from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    ordering = ("-date_joined",)
    list_display = ("email", "full_name", "auth_provider", "email_verified", "is_active", "date_joined")
    list_filter = ("auth_provider", "email_verified", "is_active", "is_staff")
    search_fields = ("email", "full_name", "google_sub")
    readonly_fields = ("date_joined", "last_login", "updated_at", "google_sub")

    fieldsets = (
        (None, {"fields": ("email", "password")}),
        ("Google Identity", {"fields": ("google_sub", "auth_provider", "email_verified")}),
        ("Profile", {"fields": ("full_name", "given_name", "family_name", "avatar_url", "locale", "signature_mood")}),
        ("Permissions", {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")}),
        ("Timestamps", {"fields": ("last_login", "date_joined", "updated_at")}),
    )

    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": ("email", "full_name", "password1", "password2", "is_staff", "is_active"),
            },
        ),
    )
