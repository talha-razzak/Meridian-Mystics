from django.contrib import admin

from .models import ContactMessage, NewsletterSubscriber, Order, OrderItem, ProductReview, WishlistItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ("product_id", "product_name", "size", "quantity", "unit_price")


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ("order_reference", "email", "city", "payment_method", "total_amount", "status", "created_at")
    list_filter = ("payment_method", "status")
    search_fields = ("order_reference", "email", "full_name")
    inlines = (OrderItemInline,)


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
