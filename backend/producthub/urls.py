from django.http import JsonResponse
from django.urls import path

from accounts import views


def home(request):
    return JsonResponse({
        "message": "ProductHub Django backend is running",
        "frontend": "http://127.0.0.1:5173",
        "api": {
            "health": "/api/health",
            "signup": "/api/auth/signup",
            "login": "/api/auth/login",
            "logout": "/api/auth/logout",
            "profile": "/api/auth/me",
            "cart": "/api/cart",
            "wishlist": "/api/wishlist",
            "ratings": "/api/ratings",
            "orders": "/api/orders",
        },
    })


def health(request):
    return JsonResponse({
        "message": "ProductHub Django API is running"
    })


urlpatterns = [
    path("", home),
    path("api/health", health),

    # Authentication
    path("api/auth/signup", views.signup),
    path("api/auth/login", views.login),
    path("api/auth/logout", views.logout),
    path("api/auth/me", views.me),

    # Cart
    path("api/cart", views.cart),
    path("api/cart/<int:product_id>", views.cart_item),

    # Wishlist
    path("api/wishlist", views.wishlist),

    # Ratings
    path("api/ratings", views.ratings),

    # Orders
    path("api/orders", views.orders),
]