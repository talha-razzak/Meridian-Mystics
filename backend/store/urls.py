from django.urls import path

from .views import (
    CatalogListView,
    ContactMessageView,
    NewsletterSubscribeView,
    OrderCancelView,
    OrderListCreateView,
    OrderReturnView,
    OrderTrackView,
    ProductReviewListCreateView,
    UpiQrSvgView,
    WishlistToggleView,
    WishlistView,
)

urlpatterns = [
    path("catalog/", CatalogListView.as_view(), name="store-catalog"),
    path("wishlist/", WishlistView.as_view(), name="store-wishlist"),
    path("wishlist/toggle/", WishlistToggleView.as_view(), name="store-wishlist-toggle"),
    path("orders/", OrderListCreateView.as_view(), name="store-orders"),
    path("orders/track/", OrderTrackView.as_view(), name="store-orders-track"),
    path("orders/<str:order_ref>/cancel/", OrderCancelView.as_view(), name="store-order-cancel"),
    path("orders/<str:order_ref>/return/", OrderReturnView.as_view(), name="store-order-return"),
    path("reviews/", ProductReviewListCreateView.as_view(), name="store-reviews"),
    path("upi-qr/", UpiQrSvgView.as_view(), name="store-upi-qr"),
    path("contact/", ContactMessageView.as_view(), name="store-contact"),
    path("newsletter/", NewsletterSubscribeView.as_view(), name="store-newsletter"),
]
