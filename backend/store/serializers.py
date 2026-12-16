from rest_framework import serializers

from .catalog import CATALOG, SIZE_MULTIPLIERS, get_catalog_map
from .models import ContactMessage, NewsletterSubscriber, Order, OrderItem, Product, ProductReview, PromoCode


def _valid_product_id(value: str) -> str:
    pid = str(value or "").strip()
    if pid not in get_catalog_map() and pid not in CATALOG:
        raise serializers.ValidationError(f"Unknown product: {pid}")
    return pid


class ProductSerializer(serializers.ModelSerializer):
    size = serializers.CharField(source="default_size")
    intensityBand = serializers.CharField(source="intensity_band")
    moodKey = serializers.CharField(source="mood_key")
    top = serializers.CharField(source="top_notes")
    heart = serializers.CharField(source="heart_notes")
    base = serializers.CharField(source="base_notes")
    desc = serializers.CharField(source="description")

    class Meta:
        model = Product
        fields = (
            "id",
            "name",
            "tag",
            "price",
            "size",
            "family",
            "occasion",
            "intensityBand",
            "badge",
            "mood",
            "moodKey",
            "notes",
            "top",
            "heart",
            "base",
            "longevity",
            "sillage",
            "intensity",
            "desc",
            "tone",
            "stock_qty",
        )


class PromoCodeSerializer(serializers.ModelSerializer):
    rate = serializers.SerializerMethodField()

    class Meta:
        model = PromoCode
        fields = ("code", "rate", "label")

    def get_rate(self, obj):
        return round(obj.discount_percent / 100.0, 4)


class WishlistToggleSerializer(serializers.Serializer):
    product_id = serializers.CharField(max_length=40)

    def validate_product_id(self, value: str) -> str:
        return _valid_product_id(value)


class OrderItemInputSerializer(serializers.Serializer):
    id = serializers.CharField(max_length=40)
    size = serializers.ChoiceField(choices=list(SIZE_MULTIPLIERS.keys()), default="50 ml")
    qty = serializers.IntegerField(min_value=1, max_value=20)

    def validate_id(self, value: str) -> str:
        return _valid_product_id(value)


class OrderCreateSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=255)
    email = serializers.EmailField(max_length=254)
    phone = serializers.CharField(max_length=24)
    address = serializers.CharField(max_length=500)
    city = serializers.CharField(max_length=120)
    state = serializers.CharField(max_length=120)
    pincode = serializers.RegexField(regex=r"^\d{6}$")
    payment = serializers.ChoiceField(choices=["UPI", "Card", "COD"], default="UPI")
    upi_utr = serializers.CharField(max_length=64, required=False, allow_blank=True, default="")
    promo = serializers.CharField(max_length=32, required=False, allow_blank=True, allow_null=True)
    gift_note = serializers.CharField(max_length=300, required=False, allow_blank=True, default="")
    items = OrderItemInputSerializer(many=True, min_length=1, max_length=25)

    def validate(self, attrs):
        if attrs.get("payment") == "UPI":
            utr = (attrs.get("upi_utr") or "").strip()
            if len(utr) < 6:
                raise serializers.ValidationError(
                    {"upi_utr": "Please enter your UPI transaction / UTR reference ID (at least 6 characters)."}
                )
            attrs["upi_utr"] = utr
        return attrs


class OrderItemSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source="product_id")
    qty = serializers.IntegerField(source="quantity")

    class Meta:
        model = OrderItem
        fields = ("id", "product_name", "size", "qty", "unit_price")


class OrderSerializer(serializers.ModelSerializer):
    order = serializers.CharField(source="order_reference")
    items = OrderItemSerializer(many=True, read_only=True)
    details = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = (
            "order",
            "details",
            "items",
            "status",
            "payment_status",
            "upi_utr",
            "confirmation_sent",
            "return_requested",
            "return_reason",
            "tracking_code",
            "created_at",
        )

    def get_details(self, obj):
        gst_amount = round(obj.total_amount - (obj.total_amount / 1.18))
        return {
            "name": obj.full_name,
            "email": obj.email,
            "phone": obj.phone,
            "address": obj.address,
            "city": obj.city,
            "state": obj.state,
            "pincode": obj.pincode,
            "payment": obj.payment_method,
            "upi_utr": obj.upi_utr,
            "payment_status": obj.payment_status,
            "confirmation_sent": obj.confirmation_sent,
            "return_requested": obj.return_requested,
            "return_reason": obj.return_reason,
            "promo": obj.promo_code or None,
            "gift_note": obj.gift_note or "",
            "discount": obj.discount_amount,
            "shipping": obj.shipping_amount,
            "gst": gst_amount,
            "total": obj.total_amount,
        }


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ("name", "email", "message")


class NewsletterSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = ("email",)

    def validate_email(self, value: str) -> str:
        return value.strip().lower()


class ProductReviewInputSerializer(serializers.Serializer):
    product_id = serializers.CharField(max_length=40)
    rating = serializers.IntegerField(min_value=1, max_value=5)
    longevity_note = serializers.CharField(max_length=40, required=False, default="10+ hrs")
    comment = serializers.CharField(min_length=6, max_length=600)

    def validate_product_id(self, value: str) -> str:
        return _valid_product_id(value)

    def validate_comment(self, value: str) -> str:
        cleaned = value.strip()
        if len(cleaned) < 6:
            raise serializers.ValidationError("Please share at least 6 characters.")
        return cleaned


class ProductReviewSerializer(serializers.ModelSerializer):
    author = serializers.SerializerMethodField()
    verified_buyer = serializers.SerializerMethodField()

    class Meta:
        model = ProductReview
        fields = ("id", "product_id", "author", "verified_buyer", "rating", "longevity_note", "comment", "updated_at")

    def get_author(self, obj):
        name = (obj.user.full_name or obj.user.email.split("@")[0]).strip()
        return name

    def get_verified_buyer(self, obj):
        return OrderItem.objects.filter(
            order__user=obj.user,
            product_id=obj.product_id,
            order__payment_status__in=["paid", "cod_pending"],
        ).exists()
