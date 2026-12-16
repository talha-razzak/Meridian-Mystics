from django.urls import path

from .views import (
    ContactMessageView,
    NewsletterSubscribeView,
    OrderListCreateView,
    OrderTrackView,
    ProductReviewListCreateView,
    UpiQrSvgView,
    WishlistToggleView,
    WishlistView,
)

urlpatterns = [
    path("wishlist/", WishlistView.as_view(), name="store-wishlist"),
    path("wishlist/toggle/", WishlistToggleView.as_view(), name="store-wishlist-toggle"),
    path("orders/", OrderListCreateView.as_view(), name="store-orders"),
    path("orders/track/", OrderTrackView.as_view(), name="store-orders-track"),
    path("reviews/", ProductReviewListCreateView.as_view(), name="store-reviews"),
    path("upi-qr/", UpiQrSvgView.as_view(), name="store-upi-qr"),
    path("contact/", ContactMessageView.as_view(), name="store-contact"),
    path("newsletter/", NewsletterSubscribeView.as_view(), name="store-newsletter"),
]
