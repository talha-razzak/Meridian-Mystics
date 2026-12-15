from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import serializers

from .models import User


class GoogleLoginSerializer(serializers.Serializer):
    """Validates incoming Google Identity Services credential / ID token payload."""

    id_token = serializers.CharField(required=False, allow_blank=False, max_length=8192)
    credential = serializers.CharField(required=False, allow_blank=False, max_length=8192)

    def validate(self, attrs):
        token = attrs.get("id_token") or attrs.get("credential")
        if not token:
            raise serializers.ValidationError(
                {"id_token": "Google ID token ('id_token' or 'credential') is required."}
            )
        attrs["token"] = token.strip()
        return attrs


class UserProfileSerializer(serializers.ModelSerializer):
    """Read-only safe representation of authenticated user profile."""

    class Meta:
        model = User
        fields = (
            "id",
            "email",
            "google_sub",
            "full_name",
            "given_name",
            "family_name",
            "avatar_url",
            "locale",
            "email_verified",
            "signature_mood",
            "auth_provider",
            "date_joined",
            "last_login",
        )
        read_only_fields = fields


class UserProfileUpdateSerializer(serializers.ModelSerializer):
    """Allows updating only safe preference fields; blocks mass assignment of protected columns."""

    ALLOWED_MOODS = ("Warm & Amber", "Floral", "Fresh", "Woody & Oud")

    signature_mood = serializers.ChoiceField(choices=ALLOWED_MOODS, required=False)
    full_name = serializers.CharField(max_length=255, required=False, allow_blank=False)

    class Meta:
        model = User
        fields = ("full_name", "signature_mood")

    def validate_full_name(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Full name cannot be blank.")
        return cleaned


class TokenVerifySerializer(serializers.Serializer):
    """Optional JSON payload for verifying an application JWT token."""

    token = serializers.CharField(required=False, allow_blank=False, max_length=4096)


class LogoutSerializer(serializers.Serializer):
    """Optional JSON payload for non-cookie API clients during logout."""

    refresh = serializers.CharField(required=False, allow_blank=False, max_length=4096)


class EmailRegisterSerializer(serializers.Serializer):
    """Validates email + password account registration."""

    full_name = serializers.CharField(max_length=255, allow_blank=False)
    email = serializers.EmailField(max_length=254)
    password = serializers.CharField(min_length=6, max_length=128, write_only=True)
    signature_mood = serializers.ChoiceField(
        choices=UserProfileUpdateSerializer.ALLOWED_MOODS,
        required=False,
        default="Warm & Amber",
    )

    def validate_full_name(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Full name cannot be blank.")
        return cleaned

    def validate_email(self, value: str) -> str:
        return value.strip().lower()

    def validate_password(self, value: str) -> str:
        try:
            validate_password(value)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(list(exc.messages)) from exc
        return value


class EmailLoginSerializer(serializers.Serializer):
    """Validates email + password sign-in."""

    email = serializers.EmailField(max_length=254)
    password = serializers.CharField(min_length=6, max_length=128, write_only=True)

    def validate_email(self, value: str) -> str:
        return value.strip().lower()

    def validate_password(self, value: str) -> str:
        try:
            validate_password(value)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(list(exc.messages)) from exc
        return value
