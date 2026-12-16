import logging
from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger("store")


def send_order_confirmation_email(order) -> bool:
    """Send an order & payment confirmation email to the buyer if not already sent."""
    if order.confirmation_sent:
        return True

    items = list(order.items.all())
    item_lines = "\n".join(
        f"  - {item.product_name} ({item.size}) x {item.quantity} — ₹{item.unit_price * item.quantity}"
        for item in items
    )
    payment_line = (
        f"UPI Payment Confirmed (UTR: {order.upi_utr})"
        if order.payment_method == "UPI"
        else f"Payment Method: {order.payment_method}"
    )

    subject = f"Meridian Mystics — Order Confirmed ({order.order_reference})"
    body = (
        f"Dear {order.full_name},\n\n"
        f"Thank you for your order with Meridian Mystics.\n"
        f"Your payment has been confirmed and your fragrance is now being packed for dispatch.\n\n"
        f"Order Reference: {order.order_reference}\n"
        f"Tracking Code: {order.tracking_code}\n"
        f"{payment_line}\n"
        f"Total Paid: ₹{order.total_amount}\n\n"
        f"Items:\n{item_lines}\n\n"
        f"Delivery Address:\n"
        f"{order.address}, {order.city}, {order.state} - {order.pincode}\n\n"
        f"With warmth,\n"
        f"Meridian Mystics Atelier"
    )

    try:
        send_mail(
            subject=subject,
            message=body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[order.email],
            fail_silently=False,
        )
        order.confirmation_sent = True
        order.save(update_fields=["confirmation_sent"])
        return True
    except Exception as exc:
        logger.warning("Failed to send confirmation email for %s: %s", order.order_reference, exc)
        return False
