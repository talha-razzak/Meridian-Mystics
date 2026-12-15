from django.urls import path

from .views import (
    ContactMessageView,
    NewsletterSubscribeView,
    OrderListCreateView,
    WishlistToggleView,
    WishlistView,
)

urlpatterns = [
    path("wishlist/", WishlistView.as_view(), name="store-wishlist"),
    path("wishlist/toggle/", WishlistToggleView.as_view(), name="store-wishlist-toggle"),
    path("orders/", OrderListCreateView.as_view(), name="store-orders"),
    path("contact/", ContactMessageView.as_view(), name="store-contact"),
    path("newsletter/", NewsletterSubscribeView.as_view(), name="store-newsletter"),
]
