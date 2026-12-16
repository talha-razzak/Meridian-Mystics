import io
import secrets
import time
from urllib.parse import urlencode

import qrcode
import qrcode.image.svg
from django.conf import settings
from django.db import OperationalError, transaction
from django.db.models import Avg, F
from django.http import HttpResponse
from rest_framework import status
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.authentication import JWTAuthentication

from .catalog import (
    CATALOG,
    calculate_shipping,
    calculate_unit_price,
    get_catalog_map,
    get_promo_rates,
)
from .emails import send_order_confirmation_email
from .models import NewsletterSubscriber, Order, OrderItem, Product, ProductReview, PromoCode, WishlistItem
from .serializers import (
    ContactMessageSerializer,
    NewsletterSerializer,
    OrderCreateSerializer,
    OrderSerializer,
    ProductReviewInputSerializer,
    ProductReviewSerializer,
    ProductSerializer,
    PromoCodeSerializer,
    WishlistToggleSerializer,
)


class WishlistView(APIView):
    """Returns or syncs the authenticated user's wishlist items."""

    permission_classes = (IsAuthenticated,)

    def get(self, request):
        ids = list(
            WishlistItem.objects.filter(user=request.user).values_list("product_id", flat=True)
        )
        return Response({"items": ids}, status=status.HTTP_200_OK)


class WishlistToggleView(APIView):
    """Toggles a fragrance in the authenticated user's MySQL wishlist."""

    permission_classes = (IsAuthenticated,)

    def post(self, request):
        serializer = WishlistToggleSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        pid = serializer.validated_data["product_id"]

        existing = WishlistItem.objects.filter(user=request.user, product_id=pid).first()
        if existing:
            existing.delete()
            saved = False
        else:
            WishlistItem.objects.create(user=request.user, product_id=pid)
            saved = True

        ids = list(
            WishlistItem.objects.filter(user=request.user).values_list("product_id", flat=True)
        )
        return Response({"saved": saved, "items": ids}, status=status.HTTP_200_OK)


class OrderListCreateView(APIView):
    """Lists orders for the authenticated user or creates a server-validated order."""

    permission_classes = (IsAuthenticated,)

    def get(self, request):
        orders = Order.objects.filter(user=request.user).prefetch_related("items")
        return Response({"orders": OrderSerializer(orders, many=True).data}, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = OrderCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        # Compute authoritative pricing server-side from MySQL Product/PromoCode (with catalog fallback)
        catalog_map = get_catalog_map()
        promo_rates = get_promo_rates()
        subtotal = 0
        resolved_items = []
        for row in data["items"]:
            pid = row["id"]
            size = row["size"]
            qty = row["qty"]
            product_meta = catalog_map.get(pid) or CATALOG[pid]
            up = calculate_unit_price(pid, size, catalog_map=catalog_map)
            subtotal += up * qty
            resolved_items.append(
                {
                    "product_id": pid,
                    "product_name": product_meta["name"],
                    "size": size,
                    "quantity": qty,
                    "unit_price": up,
                }
            )

        raw_promo = (data.get("promo") or "").strip().upper()
        promo_rate = promo_rates.get(raw_promo, 0.0)
        applied_promo = raw_promo if promo_rate > 0 else ""
        discount = round(subtotal * promo_rate)
        after_discount = max(0, subtotal - discount)
        shipping = calculate_shipping(data["items"], after_discount)
        total = after_discount + shipping

        order_ref = f"MM{str(int(time.time() * 1000))[-6:]}{secrets.token_hex(2).upper()}"
        tracking_code = f"IND-{secrets.token_hex(3).upper()}"
        owner = request.user if request.user and request.user.is_authenticated else None
        payment_method = data["payment"]
        is_upi = payment_method == "UPI"
        payment_status = "pending_verification" if is_upi else ("cod_pending" if payment_method == "COD" else "paid")
        order_status = "pending_payment" if is_upi else "dispatched"

        try:
            with transaction.atomic():
                for item in resolved_items:
                    db_prod = Product.objects.select_for_update().filter(id=item["product_id"]).first()
                    if db_prod is not None:
                        if db_prod.stock_qty < item["quantity"]:
                            return Response(
                                {"detail": f"{db_prod.name} only has {db_prod.stock_qty} unit(s) left in stock."},
                                status=status.HTTP_400_BAD_REQUEST,
                            )
                        db_prod.stock_qty = F("stock_qty") - item["quantity"]
                        db_prod.save(update_fields=["stock_qty"])

                order = Order.objects.create(
                    user=owner,
                    order_reference=order_ref,
                    full_name=data["name"].strip(),
                    email=data["email"].strip().lower(),
                    phone=data["phone"].strip(),
                    address=data["address"].strip(),
                    city=data["city"].strip(),
                    state=data["state"].strip(),
                    pincode=data["pincode"],
                    payment_method=payment_method,
                    upi_utr=(data.get("upi_utr") or "").strip(),
                    payment_status=payment_status,
                    status=order_status,
                    promo_code=applied_promo,
                    gift_note=(data.get("gift_note") or "").strip(),
                    tracking_code=tracking_code,
                    subtotal=subtotal,
                    discount_amount=discount,
                    shipping_amount=shipping,
                    total_amount=total,
                )
                OrderItem.objects.bulk_create(
                    [OrderItem(order=order, **item) for item in resolved_items]
                )
        except OperationalError:
            return Response(
                {"detail": "Database is unavailable. Please try again shortly."},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        if not is_upi:
            send_order_confirmation_email(order)

        return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)


class ContactMessageView(APIView):
    """Stores customer contact inquiries in MySQL."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"detail": "Thank you — your message has been received by our atelier."},
            status=status.HTTP_201_CREATED,
        )


class NewsletterSubscribeView(APIView):
    """Subscribes an email address to the Meridian Mystics newsletter idempotently."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    def post(self, request):
        email = str(request.data.get("email") or "").strip().lower()
        if NewsletterSubscriber.objects.filter(email=email).exists():
            return Response(
                {"detail": "You’re already on the list. Stay curious."},
                status=status.HTTP_200_OK,
            )
        serializer = NewsletterSerializer(data={"email": email})
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"detail": "You’re on the list. Stay curious."},
            status=status.HTTP_201_CREATED,
        )


class OrderTrackView(APIView):
    """Allows tracking an order when both order reference and matching email are provided."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    def get(self, request):
        ref = str(request.query_params.get("ref") or "").strip().upper()
        email = str(request.query_params.get("email") or "").strip().lower()
        if not ref or not email:
            return Response(
                {"detail": "Both order reference and email address are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        order = Order.objects.filter(order_reference=ref, email__iexact=email).prefetch_related("items").first()
        if not order:
            return Response(
                {"detail": "No matching order found for that reference and email."},
                status=status.HTTP_404_NOT_FOUND,
            )
        return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)


class ProductReviewListCreateView(APIView):
    """Reads verified product reviews or creates/updates a review for signed-in users."""

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated()]
        return [AllowAny()]

    def get_authenticators(self):
        return [JWTAuthentication()]

    def get(self, request):
        pid = str(request.query_params.get("product_id") or "").strip()
        qs = ProductReview.objects.select_related("user")
        if pid:
            qs = qs.filter(product_id=pid)
        agg = qs.aggregate(avg=Avg("rating"))
        return Response(
            {
                "count": qs.count(),
                "average_rating": round(float(agg["avg"]), 1) if agg["avg"] is not None else 4.9,
                "reviews": ProductReviewSerializer(qs[:20], many=True).data,
            },
            status=status.HTTP_200_OK,
        )

    def post(self, request):
        serializer = ProductReviewInputSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        d = serializer.validated_data
        review, _ = ProductReview.objects.update_or_create(
            user=request.user,
            product_id=d["product_id"],
            defaults={
                "rating": d["rating"],
                "longevity_note": d["longevity_note"],
                "comment": d["comment"],
            },
        )
        return Response(ProductReviewSerializer(review).data, status=status.HTTP_201_CREATED)


class UpiQrSvgView(APIView):
    """Generates a dark-themed SVG UPI QR locked to the exact payable amount."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    def get(self, request):
        raw_amount = str(request.query_params.get("amount") or "").strip()
        try:
            amount_val = float(raw_amount)
        except (TypeError, ValueError):
            return Response({"detail": "A valid positive amount is required."}, status=status.HTTP_400_BAD_REQUEST)

        if amount_val <= 0 or amount_val > 500000:
            return Response({"detail": "Amount must be between 1 and 500000."}, status=status.HTTP_400_BAD_REQUEST)

        params = urlencode(
            {
                "pa": settings.UPI_VPA,
                "pn": settings.UPI_MERCHANT_NAME,
                "am": f"{amount_val:.2f}",
                "cu": "INR",
                "tn": "Meridian Mystics Order",
            }
        )
        upi_uri = f"upi://pay?{params}"

        qr = qrcode.QRCode(
            version=None,
            error_correction=qrcode.constants.ERROR_CORRECT_M,
            box_size=10,
            border=2,
        )
        qr.add_data(upi_uri)
        qr.make(fit=True)

        img = qr.make_image(image_factory=qrcode.image.svg.SvgPathImage)
        buf = io.BytesIO()
        img.save(buf)
        svg = buf.getvalue().decode("utf-8")
        svg = svg.replace('fill="#000000"', 'fill="#f6ead9"').replace("fill='#000000'", "fill='#f6ead9'")

        response = HttpResponse(svg, content_type="image/svg+xml; charset=utf-8")
        response["Cache-Control"] = "no-store"
        return response


class CatalogListView(APIView):
    """Returns active products (with live MySQL stock) and active promo codes."""

    permission_classes = (AllowAny,)
    authentication_classes = ()

    def get(self, request):
        products = Product.objects.filter(is_active=True)
        promos = PromoCode.objects.filter(is_active=True)
        return Response(
            {
                "products": ProductSerializer(products, many=True).data,
                "promos": PromoCodeSerializer(promos, many=True).data,
            },
            status=status.HTTP_200_OK,
        )


class OrderCancelView(APIView):
    """Allows the authenticated owner to cancel a pending/dispatched order and restore stock."""

    permission_classes = (IsAuthenticated,)

    def post(self, request, order_ref: str):
        with transaction.atomic():
            order = (
                Order.objects.select_for_update()
                .filter(order_reference=order_ref.strip().upper(), user=request.user)
                .prefetch_related("items")
                .first()
            )
            if not order:
                return Response({"detail": "Order not found."}, status=status.HTTP_404_NOT_FOUND)
            if order.status == "cancelled":
                return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)
            if order.status not in ("pending_payment", "dispatched"):
                return Response(
                    {"detail": "This order can no longer be cancelled."},
                    status=status.HTTP_400_BAD_REQUEST,
                )
            for item in order.items.all():
                Product.objects.filter(id=item.product_id).update(stock_qty=F("stock_qty") + item.quantity)
            order.status = "cancelled"
            if order.payment_status == "pending_verification":
                order.payment_status = "failed"
            order.save(update_fields=["status", "payment_status"])
        return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)


class OrderReturnView(APIView):
    """Allows the authenticated owner to request a return on an eligible order."""

    permission_classes = (IsAuthenticated,)

    def post(self, request, order_ref: str):
        reason = str((request.data or {}).get("reason") or "Customer requested return").strip()[:300]
        order = Order.objects.filter(order_reference=order_ref.strip().upper(), user=request.user).prefetch_related("items").first()
        if not order:
            return Response({"detail": "Order not found."}, status=status.HTTP_404_NOT_FOUND)
        if order.status == "cancelled":
            return Response({"detail": "Cancelled orders cannot be returned."}, status=status.HTTP_400_BAD_REQUEST)
        order.return_requested = True
        order.return_reason = reason or "Customer requested return"
        order.save(update_fields=["return_requested", "return_reason"])
        return Response(OrderSerializer(order).data, status=status.HTTP_200_OK)
