from django.conf import settings
from django.db import models


class Product(models.Model):
    id = models.CharField(max_length=40, primary_key=True)
    name = models.CharField(max_length=120)
    tag = models.CharField(max_length=120, blank=True)
    price = models.PositiveIntegerField()
    default_size = models.CharField(max_length=16, default="50 ml")
    family = models.CharField(max_length=24, default="warm")
    occasion = models.CharField(max_length=24, default="signature")
    intensity_band = models.CharField(max_length=24, default="balanced")
    badge = models.CharField(max_length=32, blank=True)
    mood = models.CharField(max_length=120, blank=True)
    mood_key = models.CharField(max_length=24, default="warmth")
    notes = models.CharField(max_length=200, blank=True)
    top_notes = models.CharField(max_length=200, blank=True)
    heart_notes = models.CharField(max_length=200, blank=True)
    base_notes = models.CharField(max_length=200, blank=True)
    longevity = models.CharField(max_length=32, default="8–10 hrs")
    sillage = models.CharField(max_length=40, default="Moderate")
    intensity = models.PositiveSmallIntegerField(default=80)
    description = models.TextField(blank=True)
    tone = models.CharField(max_length=24, default="noir")
    stock_qty = models.PositiveIntegerField(default=50)
    is_active = models.BooleanField(default=True)
    sort_order = models.PositiveSmallIntegerField(default=10)

    class Meta:
        db_table = "mm_products"
        ordering = ["sort_order", "name"]

    def __str__(self) -> str:
        return f"{self.name} (₹{self.price} · stock {self.stock_qty})"


class PromoCode(models.Model):
    code = models.CharField(max_length=32, primary_key=True)
    discount_percent = models.PositiveSmallIntegerField(default=10)
    label = models.CharField(max_length=80)
    is_active = models.BooleanField(default=True)

    class Meta:
        db_table = "mm_promo_codes"
        ordering = ["code"]

    def __str__(self) -> str:
        return f"{self.code} ({self.discount_percent}%)"


class WishlistItem(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="wishlist_items",
    )
    product_id = models.CharField(max_length=40, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "mm_wishlist_items"
        unique_together = ("user", "product_id")
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.user_id}:{self.product_id}"


class Order(models.Model):
    PAYMENT_METHODS = (
        ("UPI", "UPI"),
        ("Card", "Card"),
        ("COD", "Cash on Delivery"),
    )
    PAYMENT_STATUSES = (
        ("pending_verification", "Pending UPI Verification"),
        ("paid", "Payment Confirmed"),
        ("cod_pending", "Cash on Delivery"),
        ("failed", "Payment Failed"),
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="orders",
    )
    order_reference = models.CharField(max_length=32, unique=True, db_index=True)
    full_name = models.CharField(max_length=255)
    email = models.EmailField(max_length=254)
    phone = models.CharField(max_length=24)
    address = models.CharField(max_length=500)
    city = models.CharField(max_length=120)
    state = models.CharField(max_length=120)
    pincode = models.CharField(max_length=10)
    payment_method = models.CharField(max_length=16, choices=PAYMENT_METHODS, default="UPI")
    upi_utr = models.CharField(max_length=64, blank=True)
    payment_status = models.CharField(max_length=32, choices=PAYMENT_STATUSES, default="pending_verification")
    confirmation_sent = models.BooleanField(default=False)
    promo_code = models.CharField(max_length=32, blank=True)
    subtotal = models.PositiveIntegerField()
    discount_amount = models.PositiveIntegerField(default=0)
    shipping_amount = models.PositiveIntegerField(default=0)
    total_amount = models.PositiveIntegerField()
    gift_note = models.CharField(max_length=300, blank=True)
    tracking_code = models.CharField(max_length=32, blank=True)
    status = models.CharField(max_length=32, default="dispatched")
    return_requested = models.BooleanField(default=False)
    return_reason = models.CharField(max_length=300, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "mm_orders"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.order_reference


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    product_id = models.CharField(max_length=40)
    product_name = models.CharField(max_length=120)
    size = models.CharField(max_length=16, default="50 ml")
    quantity = models.PositiveSmallIntegerField(default=1)
    unit_price = models.PositiveIntegerField()

    class Meta:
        db_table = "mm_order_items"

    def __str__(self) -> str:
        return f"{self.order.order_reference} · {self.product_name} ({self.size}) × {self.quantity}"


class ContactMessage(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField(max_length=254)
    message = models.TextField(max_length=4000)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "mm_contact_messages"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.email} ({self.created_at:%Y-%m-%d})"


class NewsletterSubscriber(models.Model):
    email = models.EmailField(max_length=254, unique=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "mm_newsletter_subscribers"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.email


class ProductReview(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="reviews",
    )
    product_id = models.CharField(max_length=40, db_index=True)
    rating = models.PositiveSmallIntegerField(default=5)
    longevity_note = models.CharField(max_length=40, default="10+ hrs")
    comment = models.TextField(max_length=600)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "mm_product_reviews"
        unique_together = ("user", "product_id")
        ordering = ["-updated_at"]

    def __str__(self) -> str:
        return f"{self.product_id} ({self.rating}★) by {self.user_id}"
