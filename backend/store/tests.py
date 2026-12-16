from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APIClient, APITestCase
from rest_framework_simplejwt.tokens import RefreshToken

from .models import ContactMessage, NewsletterSubscriber, Order

User = get_user_model()


class StoreApiTests(APITestCase):
    def setUp(self):
        self.user_a = User.objects.create_user(email="a@example.com", google_sub="sub-a", full_name="User A")
        self.user_b = User.objects.create_user(email="b@example.com", google_sub="sub-b", full_name="User B")
        self.token_a = str(RefreshToken.for_user(self.user_a).access_token)
        self.token_b = str(RefreshToken.for_user(self.user_b).access_token)

    def test_wishlist_requires_auth_and_is_user_scoped(self):
        self.assertEqual(APIClient().get("/api/store/wishlist/").status_code, status.HTTP_401_UNAUTHORIZED)

        c_a = APIClient()
        c_a.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token_a}")
        res = c_a.post("/api/store/wishlist/toggle/", {"product_id": "noir"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.assertTrue(res.data["saved"])
        self.assertEqual(res.data["items"], ["noir"])

        c_b = APIClient()
        c_b.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token_b}")
        res_b = c_b.get("/api/store/wishlist/")
        self.assertEqual(res_b.status_code, status.HTTP_200_OK)
        self.assertEqual(res_b.data["items"], [])

    def test_order_computes_authoritative_pricing_and_prevents_idor(self):
        # Unauthenticated checkout is rejected
        unauth_res = APIClient().post(
            "/api/store/orders/",
            {
                "name": "Guest",
                "email": "guest@example.com",
                "phone": "9876543210",
                "address": "12 Marine Drive",
                "city": "Mumbai",
                "state": "Maharashtra",
                "pincode": "400001",
                "payment": "UPI",
                "items": [{"id": "noir", "size": "50 ml", "qty": 1}],
            },
            format="json",
        )
        self.assertEqual(unauth_res.status_code, status.HTTP_401_UNAUTHORIZED)

        c_a = APIClient()
        c_a.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token_a}")
        # Noir 50 ml = 2499; NEWYEAR20 = 20% off (500) -> 1999 (>= 1499 -> free shipping)
        res = c_a.post(
            "/api/store/orders/",
            {
                "name": "User A",
                "email": "a@example.com",
                "phone": "9876543210",
                "address": "12 Marine Drive",
                "city": "Mumbai",
                "state": "Maharashtra",
                "pincode": "400001",
                "payment": "UPI",
                "upi_utr": "412345678901",
                "promo": "NEWYEAR20",
                "items": [{"id": "noir", "size": "50 ml", "qty": 1}],
            },
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res.data["details"]["discount"], 500)
        self.assertEqual(res.data["details"]["shipping"], 0)
        self.assertEqual(res.data["details"]["total"], 1999)
        self.assertEqual(Order.objects.count(), 1)

        # User A sees their order; User B sees empty list (IDOR protection)
        self.assertEqual(len(c_a.get("/api/store/orders/").data["orders"]), 1)
        c_b = APIClient()
        c_b.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token_b}")
        self.assertEqual(len(c_b.get("/api/store/orders/").data["orders"]), 0)
        self.assertEqual(APIClient().get("/api/store/orders/").status_code, status.HTTP_401_UNAUTHORIZED)

    def test_contact_and_newsletter_persistence(self):
        c = APIClient()
        c_res = c.post(
            "/api/store/contact/",
            {"name": "Riya", "email": "riya@example.com", "message": "Tell me about Saffron Dusk."},
            format="json",
        )
        self.assertEqual(c_res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactMessage.objects.count(), 1)

        n1 = c.post("/api/store/newsletter/", {"email": "riya@example.com"}, format="json")
        self.assertEqual(n1.status_code, status.HTTP_201_CREATED)
        n2 = c.post("/api/store/newsletter/", {"email": "RIYA@example.com"}, format="json")
        self.assertEqual(n2.status_code, status.HTTP_200_OK)
        self.assertEqual(NewsletterSubscriber.objects.count(), 1)

    def test_coffret_gift_note_order_tracking_and_reviews(self):
        c_a = APIClient()
        c_a.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token_a}")

        # Coffret + Gift Note order
        res = c_a.post(
            "/api/store/orders/",
            {
                "name": "User A",
                "email": "a@example.com",
                "phone": "9876543210",
                "address": "12 Marine Drive",
                "city": "Mumbai",
                "state": "Maharashtra",
                "pincode": "400001",
                "payment": "UPI",
                "upi_utr": "412345678902",
                "gift_note": "Happy Birthday!",
                "items": [{"id": "coffret", "size": "2 ml × 5", "qty": 1}],
            },
            format="json",
        )
        self.assertEqual(res.status_code, status.HTTP_201_CREATED)
        self.assertEqual(res.data["details"]["gift_note"], "Happy Birthday!")
        self.assertTrue(res.data["tracking_code"].startswith("IND-"))
        order_ref = res.data["order"]

        # Track requires matching email
        bad_track = APIClient().get(f"/api/store/orders/track/?ref={order_ref}&email=wrong@example.com")
        self.assertEqual(bad_track.status_code, status.HTTP_404_NOT_FOUND)
        ok_track = APIClient().get(f"/api/store/orders/track/?ref={order_ref}&email=a@example.com")
        self.assertEqual(ok_track.status_code, status.HTTP_200_OK)
        self.assertEqual(ok_track.data["order"], order_ref)

        # Product reviews require auth for POST, public for GET
        self.assertEqual(
            APIClient().post("/api/store/reviews/", {"product_id": "noir", "rating": 5, "comment": "Amazing scent!"}, format="json").status_code,
            status.HTTP_401_UNAUTHORIZED,
        )
        rev_res = c_a.post(
            "/api/store/reviews/",
            {"product_id": "noir", "rating": 5, "longevity_note": "10+ hrs", "comment": "Lasted all evening on cashmere."},
            format="json",
        )
        self.assertEqual(rev_res.status_code, status.HTTP_201_CREATED)
        get_rev = APIClient().get("/api/store/reviews/?product_id=noir")
        self.assertEqual(get_rev.status_code, status.HTTP_200_OK)
        self.assertEqual(get_rev.data["count"], 1)

    def test_trial_perfume_ten_rupees_and_upi_utr_required(self):
        c_a = APIClient()
        c_a.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token_a}")

        # Missing UTR for UPI should return 400
        bad = c_a.post(
            "/api/store/orders/",
            {
                "name": "User A",
                "email": "a@example.com",
                "phone": "9876543210",
                "address": "12 Marine Drive",
                "city": "Mumbai",
                "state": "Maharashtra",
                "pincode": "400001",
                "payment": "UPI",
                "items": [{"id": "trial", "size": "2 ml", "qty": 1}],
            },
            format="json",
        )
        self.assertEqual(bad.status_code, status.HTTP_400_BAD_REQUEST)

        # Valid UPI UTR for ₹10 trial perfume gets complimentary shipping -> total 10
        ok = c_a.post(
            "/api/store/orders/",
            {
                "name": "User A",
                "email": "a@example.com",
                "phone": "9876543210",
                "address": "12 Marine Drive",
                "city": "Mumbai",
                "state": "Maharashtra",
                "pincode": "400001",
                "payment": "UPI",
                "upi_utr": "412345678909",
                "items": [{"id": "trial", "size": "2 ml", "qty": 1}],
            },
            format="json",
        )
        self.assertEqual(ok.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ok.data["details"]["shipping"], 0)
        self.assertEqual(ok.data["details"]["total"], 10)
        self.assertEqual(ok.data["payment_status"], "pending_verification")
        self.assertEqual(ok.data["status"], "pending_payment")

        # Dynamic amount-locked UPI QR SVG endpoint
        qr_bad = APIClient().get("/api/store/upi-qr/?amount=0")
        self.assertEqual(qr_bad.status_code, status.HTTP_400_BAD_REQUEST)
        qr_ok = APIClient().get("/api/store/upi-qr/?amount=10")
        self.assertEqual(qr_ok.status_code, status.HTTP_200_OK)
        self.assertIn("image/svg+xml", qr_ok["Content-Type"])
        self.assertIn("#f6ead9", qr_ok.content.decode("utf-8"))

        # Catalog endpoint returns seeded MySQL products & promos
        cat_res = APIClient().get("/api/store/catalog/")
        self.assertEqual(cat_res.status_code, status.HTTP_200_OK)
        self.assertTrue(any(p["id"] == "trial" and p["price"] == 10 for p in cat_res.data["products"]))

        # Cancel order restores stock and enforces ownership (User B cannot cancel User A's order)
        order_ref = ok.data["order"]
        c_b = APIClient()
        c_b.credentials(HTTP_AUTHORIZATION=f"Bearer {self.token_b}")
        self.assertEqual(c_b.post(f"/api/store/orders/{order_ref}/cancel/").status_code, status.HTTP_404_NOT_FOUND)
        cancel_res = c_a.post(f"/api/store/orders/{order_ref}/cancel/")
        self.assertEqual(cancel_res.status_code, status.HTTP_200_OK)
        self.assertEqual(cancel_res.data["status"], "cancelled")

        # COD order allows return request and marks review as verified_buyer
        cod = c_a.post(
            "/api/store/orders/",
            {
                "name": "User A",
                "email": "a@example.com",
                "phone": "9876543210",
                "address": "12 Marine Drive",
                "city": "Mumbai",
                "state": "Maharashtra",
                "pincode": "400001",
                "payment": "COD",
                "items": [{"id": "noir", "size": "50 ml", "qty": 1}],
            },
            format="json",
        )
        self.assertEqual(cod.status_code, status.HTTP_201_CREATED)
        ret = c_a.post(f"/api/store/orders/{cod.data['order']}/return/", {"reason": "Wrong size"}, format="json")
        self.assertEqual(ret.status_code, status.HTTP_200_OK)
        self.assertTrue(ret.data["return_requested"])
        c_a.post(
            "/api/store/reviews/",
            {"product_id": "noir", "rating": 5, "longevity_note": "10+ hrs", "comment": "Bought and loved it!"},
            format="json",
        )
        revs = APIClient().get("/api/store/reviews/?product_id=noir").data["reviews"]
        self.assertTrue(revs[0]["verified_buyer"])

        # SEO & Password reset endpoints
        self.assertEqual(APIClient().get("/sitemap.xml").status_code, status.HTTP_200_OK)
        self.assertEqual(APIClient().get("/robots.txt").status_code, status.HTTP_200_OK)
        self.assertEqual(
            APIClient().post("/api/auth/password-reset/request/", {"email": "a@example.com"}, format="json").status_code,
            status.HTTP_200_OK,
        )
