from django.contrib import admin, messages

from .emails import send_order_confirmation_email
from .models import (
    ContactMessage,
    NewsletterSubscriber,
    Order,
    OrderItem,
    Product,
    ProductReview,
    PromoCode,
    WishlistItem,
)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "price", "stock_qty", "family", "badge", "is_active", "sort_order")
    list_filter = ("family", "is_active", "occasion")
    list_editable = ("price", "stock_qty", "is_active", "sort_order")
    search_fields = ("id", "name", "notes")


@admin.register(PromoCode)
class PromoCodeAdmin(admin.ModelAdmin):
    list_display = ("code", "discount_percent", "label", "is_active")
    list_editable = ("discount_percent", "is_active")


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("product_id", "product_name", "size", "quantity", "unit_price")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "order_reference",
        "email",
        "payment_method",
        "payment_status",
        "upi_utr",
        "total_amount",
        "status",
        "confirmation_sent",
        "created_at",
    )
    list_filter = ("payment_method", "payment_status", "status", "confirmation_sent")
    search_fields = ("order_reference", "email", "full_name", "upi_utr")
    inlines = (OrderItemInline,)
    actions = ("confirm_upi_payment_and_notify",)

    @admin.action(description="Confirm payment received, mark dispatched & email buyer")
    def confirm_upi_payment_and_notify(self, request, queryset):
        confirmed = 0
        for order in queryset:
            order.payment_status = "paid"
            order.status = "dispatched"
            order.save(update_fields=["payment_status", "status"])
            send_order_confirmation_email(order)
            confirmed += 1
        self.message_user(
            request,
            f"Confirmed payment and triggered buyer confirmation for {confirmed} order(s).",
            level=messages.SUCCESS,
        )

    def save_model(self, request, obj, form, change):
        if obj.payment_status == "paid" and obj.status == "pending_payment":
            obj.status = "dispatched"
        super().save_model(request, obj, form, change)
        if obj.payment_status == "paid" and not obj.confirmation_sent:
            send_order_confirmation_email(obj)


@admin.register(WishlistItem)
class WishlistItemAdmin(admin.ModelAdmin):
    list_display = ("user", "product_id", "created_at")


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "created_at")
    search_fields = ("name", "email")


@admin.register(NewsletterSubscriber)
class NewsletterSubscriberAdmin(admin.ModelAdmin):
    list_display = ("email", "created_at")
    search_fields = ("email",)


@admin.register(ProductReview)
class ProductReviewAdmin(admin.ModelAdmin):
    list_display = ("product_id", "user", "rating", "longevity_note", "updated_at")
    list_filter = ("rating", "product_id")
