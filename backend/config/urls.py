"""Root URL configuration for Meridian Mystics."""
from django.conf import settings
from django.contrib import admin
from django.http import FileResponse, Http404, HttpResponse
from django.urls import include, path, re_path


def serve_sitemap(request):
    base = request.build_absolute_uri("/").rstrip("/")
    from store.catalog import CATALOG

    urls = [
        f"{base}/",
        f"{base}/collection",
        f"{base}/story",
        f"{base}/contact",
    ] + [f"{base}/product/{pid}" for pid in CATALOG.keys()]
    xml = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls)
        + "</urlset>\n"
    )
    return HttpResponse(xml, content_type="application/xml; charset=utf-8")


def serve_robots(request):
    base = request.build_absolute_uri("/").rstrip("/")
    txt = f"User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nSitemap: {base}/sitemap.xml\n"
    return HttpResponse(txt, content_type="text/plain; charset=utf-8")


def serve_frontend_asset(request, filename: str):
    allowed = {
        "index.html": "text/html; charset=utf-8",
        "styles.css": "text/css; charset=utf-8",
        "script.js": "application/javascript; charset=utf-8",
        "assets/og-preview.svg": "image/svg+xml",
        "assets/og-preview.png": "image/png",
        "assets/upi-qr.png": "image/png",
    }
    content_type = allowed.get(filename)
    if not content_type:
        raise Http404("Not found")
    file_path = settings.PROJECT_ROOT / filename
    if not file_path.exists():
        raise Http404("Not found")
    return FileResponse(open(file_path, "rb"), content_type=content_type)


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("accounts.urls")),
    path("api/store/", include("store.urls")),
    path("", serve_frontend_asset, {"filename": "index.html"}, name="frontend-home"),
    path("index.html", serve_frontend_asset, {"filename": "index.html"}),
    path("styles.css", serve_frontend_asset, {"filename": "styles.css"}),
    path("script.js", serve_frontend_asset, {"filename": "script.js"}),
    path("assets/og-preview.svg", serve_frontend_asset, {"filename": "assets/og-preview.svg"}),
    path("assets/og-preview.png", serve_frontend_asset, {"filename": "assets/og-preview.png"}),
    path("assets/upi-qr.png", serve_frontend_asset, {"filename": "assets/upi-qr.png"}),
    path("sitemap.xml", serve_sitemap, name="sitemap"),
    path("robots.txt", serve_robots, name="robots"),
    re_path(r"^(collection|story|contact|login|checkout|success|product/[a-zA-Z0-9_-]+)/?$", serve_frontend_asset, {"filename": "index.html"}),
]
