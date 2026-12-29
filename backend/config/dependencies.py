from fastapi import Depends

from config.settings import Settings, BaseAppSettings
from security.token_manager import JWTAuthManager


def get_settings() -> BaseAppSettings:
    return Settings()


def get_jwt_auth_manager(settings: Settings = Depends(get_settings)) -> JWTAuthManager:
    # No fallback keys: random ones would differ between serverless instances.
    if not settings.SECRET_KEY_ACCESS or not settings.SECRET_KEY_REFRESH:
        raise RuntimeError("SECRET_KEY_ACCESS and SECRET_KEY_REFRESH must be set")

    return JWTAuthManager(
        secret_key_access=settings.SECRET_KEY_ACCESS,
        secret_key_refresh=settings.SECRET_KEY_REFRESH,
        algorithm=settings.JWT_SIGNING_ALGORITHM,
    )
