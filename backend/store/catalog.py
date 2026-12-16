"""Authoritative server-side catalog, size multipliers, and promo codes."""

CATALOG = {
    "noir": {"name": "Noir Édition", "price": 2499},
    "rose": {"name": "Rose After Hours", "price": 1899},
    "amber": {"name": "Amber Velvet", "price": 2199},
    "velvet": {"name": "Velvet Dawn", "price": 1699},
    "oud": {"name": "Oud Nocturne", "price": 2899},
    "bloom": {"name": "Petal Theory", "price": 1799},
    "saffron": {"name": "Saffron Dusk", "price": 2399},
    "neroli": {"name": "Neroli Meridian", "price": 1649},
    "cedar": {"name": "Cedar Reverie", "price": 2299},
    "coffret": {"name": "Discovery Coffret (5×2 ml)", "price": 699},
    "trial": {"name": "Atelier Trial Drop", "price": 10},
}

SIZE_MULTIPLIERS = {
    "2 ml": 1.0,
    "2 ml × 5": 1.0,
    "30 ml": 0.72,
    "50 ml": 1.0,
    "100 ml": 1.55,
}

PROMO_RATES = {
    "NEWYEAR20": 0.20,
    "WELCOME10": 0.10,
}

FREE_SHIPPING_THRESHOLD = 1499
STANDARD_SHIPPING_FEE = 99


def calculate_shipping(items: list[dict], after_discount: int) -> int:
    if after_discount >= FREE_SHIPPING_THRESHOLD:
        return 0
    if items and all((row.get("id") or row.get("product_id")) == "trial" for row in items):
        return 0
    return STANDARD_SHIPPING_FEE


def get_catalog_map() -> dict:
    """Return active catalog from MySQL Product table, falling back to baseline CATALOG."""
    try:
        from .models import Product

        rows = list(Product.objects.filter(is_active=True))
        if rows:
            return {
                p.id: {
                    "name": p.name,
                    "price": p.price,
                    "stock_qty": p.stock_qty,
                }
                for p in rows
            }
    except Exception:
        pass
    return CATALOG


def get_promo_rates() -> dict:
    """Return active promo discount rates from MySQL PromoCode table, falling back to PROMO_RATES."""
    try:
        from .models import PromoCode

        rows = list(PromoCode.objects.filter(is_active=True))
        if rows:
            return {p.code.upper(): round(p.discount_percent / 100.0, 4) for p in rows}
    except Exception:
        pass
    return PROMO_RATES


def calculate_unit_price(product_id: str, size: str = "50 ml", catalog_map: dict | None = None) -> int:
    source = catalog_map or get_catalog_map()
    product = source.get(product_id) or CATALOG.get(product_id)
    if not product:
        raise ValueError(f"Unknown product: {product_id}")
    mult = SIZE_MULTIPLIERS.get(size)
    if mult is None:
        raise ValueError(f"Invalid size: {size}")
    return round(product["price"] * mult)
