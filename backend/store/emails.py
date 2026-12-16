import html
import logging

from django.conf import settings
from django.core.mail import EmailMultiAlternatives

logger = logging.getLogger("store")


def send_order_confirmation_email(order) -> bool:
    """Send a branded HTML + text order & payment confirmation email to the buyer."""
    if order.confirmation_sent:
        return True

    items = list(order.items.all())
    item_lines = "\n".join(
        f"  - {item.product_name} ({item.size}) x {item.quantity} — ₹{item.unit_price * item.quantity}"
        for item in items
    )
    item_rows_html = "".join(
        f"<tr><td style='padding:8px 0;border-bottom:1px solid #3a141c;color:#f6ead9;'>"
        f"{html.escape(item.product_name)} ({html.escape(item.size)}) × {item.quantity}</td>"
        f"<td style='padding:8px 0;border-bottom:1px solid #3a141c;text-align:right;color:#e9c78b;'>"
        f"₹{item.unit_price * item.quantity}</td></tr>"
        for item in items
    )
    payment_line = (
        f"UPI Payment Confirmed (UTR: {order.upi_utr})"
        if order.payment_method == "UPI"
        else f"Payment Method: {order.payment_method}"
    )
    gst_amount = round(order.total_amount - (order.total_amount / 1.18))

    subject = f"Meridian Mystics — Order Confirmed ({order.order_reference})"
    text_body = (
        f"Dear {order.full_name},\n\n"
        f"Thank you for your order with Meridian Mystics.\n"
        f"Your payment has been confirmed and your fragrance is now being packed for dispatch.\n\n"
        f"Order Reference: {order.order_reference}\n"
        f"Tracking Code: {order.tracking_code}\n"
        f"{payment_line}\n"
        f"Total Paid: ₹{order.total_amount} (incl. 18% GST ₹{gst_amount})\n\n"
        f"Items:\n{item_lines}\n\n"
        f"Delivery Address:\n"
        f"{order.address}, {order.city}, {order.state} - {order.pincode}\n\n"
        f"With warmth,\n"
        f"Meridian Mystics Atelier"
    )
    html_body = f"""
    <div style="background:#1a0307;padding:32px 20px;font-family:Georgia,serif;color:#f6ead9;">
      <div style="max-width:580px;margin:0 auto;border:1px solid #6b4c28;background:#24050b;padding:32px;">
        <p style="margin:0 0 8px;font-size:11px;letter-spacing:3px;color:#e9c78b;">MERIDIAN MYSTICS · ATELIER RECEIPT</p>
        <h1 style="margin:0 0 14px;font-size:28px;font-weight:400;color:#ffffff;">Your scent is on its way.</h1>
        <p style="margin:0 0 22px;font-size:14px;line-height:1.65;color:#cbb5ae;">
          Dear {html.escape(order.full_name)}, thank you for choosing Meridian Mystics.
          Your order <strong style="color:#e9c78b;">{html.escape(order.order_reference)}</strong> is confirmed and being packed in our velvet keepsake box.
        </p>
        <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:18px;">
          {item_rows_html}
          <tr>
            <td style="padding:10px 0 4px;color:#cbb5ae;">Shipping</td>
            <td style="padding:10px 0 4px;text-align:right;color:#f6ead9;">{"COMPLIMENTARY" if order.shipping_amount == 0 else f"₹{order.shipping_amount}"}</td>
          </tr>
          <tr>
            <td style="padding:4px 0;color:#cbb5ae;">Included GST (18%)</td>
            <td style="padding:4px 0;text-align:right;color:#cbb5ae;">₹{gst_amount}</td>
          </tr>
          <tr>
            <td style="padding:10px 0 0;font-weight:bold;color:#ffffff;">Total</td>
            <td style="padding:10px 0 0;text-align:right;font-weight:bold;color:#e9c78b;font-size:16px;">₹{order.total_amount}</td>
          </tr>
        </table>
        <p style="margin:0 0 8px;font-size:12px;color:#e9c78b;">{html.escape(payment_line)} · Tracking: {html.escape(order.tracking_code)}</p>
        <p style="margin:0;font-size:12px;line-height:1.6;color:#cbb5ae;">
          Delivery to: {html.escape(order.address)}, {html.escape(order.city)}, {html.escape(order.state)} — {html.escape(order.pincode)}
        </p>
      </div>
    </div>
    """

    try:
        msg = EmailMultiAlternatives(
            subject=subject,
            body=text_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[order.email],
        )
        msg.attach_alternative(html_body, "text/html")
        msg.send(fail_silently=False)
        order.confirmation_sent = True
        order.save(update_fields=["confirmation_sent"])
        return True
    except Exception as exc:
        logger.warning("Failed to send confirmation email for %s: %s", order.order_reference, exc)
        return False


def send_password_reset_email(user, reset_url: str) -> bool:
    """Send a password reset link email for email/password accounts."""
    subject = "Meridian Mystics — Reset Your Password"
    text_body = (
        f"Hello {user.full_name or user.email},\n\n"
        f"We received a request to reset your Meridian Mystics account password.\n"
        f"Open the link below to choose a new password:\n{reset_url}\n\n"
        f"If you did not request this, you can safely ignore this email."
    )
    html_body = f"""
    <div style="background:#1a0307;padding:32px 20px;font-family:Georgia,serif;color:#f6ead9;">
      <div style="max-width:520px;margin:0 auto;border:1px solid #6b4c28;background:#24050b;padding:30px;">
        <p style="margin:0 0 8px;font-size:11px;letter-spacing:3px;color:#e9c78b;">MERIDIAN MYSTICS</p>
        <h2 style="margin:0 0 12px;font-weight:400;color:#ffffff;">Reset your password</h2>
        <p style="margin:0 0 22px;font-size:14px;line-height:1.65;color:#cbb5ae;">
          Click the button below to set a new password for {html.escape(user.email)}.
        </p>
        <a href="{html.escape(reset_url)}" style="display:inline-block;padding:12px 22px;background:#e9c78b;color:#24050b;text-decoration:none;font-size:12px;letter-spacing:2px;font-weight:bold;">
          RESET PASSWORD ↗
        </a>
      </div>
    </div>
    """
    try:
        msg = EmailMultiAlternatives(
            subject=subject,
            body=text_body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=[user.email],
        )
        msg.attach_alternative(html_body, "text/html")
        msg.send(fail_silently=False)
        return True
    except Exception as exc:
        logger.warning("Failed to send password reset email to %s: %s", user.email, exc)
        return False
