import json
from decimal import Decimal, InvalidOperation

from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth import login as auth_login
from django.contrib.auth import logout as auth_logout
from django.core.exceptions import ValidationError
from django.contrib.auth.password_validation import validate_password
from django.db.models import Avg, Count
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import (
    CartItem,
    ProductRating,
    Profile,
    WishlistItem,
    Order,
    OrderItem,
)

User = get_user_model()


def read_json(request):
    try:
        return json.loads(request.body or "{}")
    except json.JSONDecodeError:
        return None


def user_payload(user):
    return {
        "id": user.id,
        "name": user.first_name,
        "email": user.email,
        "mobile": getattr(user.profile, "mobile", ""),
    }


def require_login(request):
    if not request.user.is_authenticated:
        return JsonResponse({"message": "Please login first"}, status=401)
    return None


def product_payload(data):
    try:
        product_id = int(data.get("id") or data.get("product_id") or 0)
    except (TypeError, ValueError):
        product_id = 0

    try:
        price = Decimal(str(data.get("price") or 0)).quantize(Decimal("0.01"))
    except (InvalidOperation, TypeError, ValueError):
        price = Decimal("0.00")

    return {
        "product_id": product_id,
        "title": str(data.get("title") or "").strip(),
        "price": price,
        "thumbnail": str(data.get("thumbnail") or "").strip(),
    }


def cart_payload(item):
    return {
        "id": item.product_id,
        "title": item.title,
        "price": float(item.price),
        "thumbnail": item.thumbnail,
        "quantity": item.quantity,
    }


def wishlist_payload(item):
    return {
        "id": item.product_id,
        "title": item.title,
        "price": float(item.price),
        "thumbnail": item.thumbnail,
    }


def cart_response(user):
    items = CartItem.objects.filter(user=user).order_by("-updated_at")
    cart_items = [cart_payload(item) for item in items]

    total_price = sum(
        item["price"] * item["quantity"] for item in cart_items
    )

    return {
        "items": cart_items,
        "priceDetails": {
            "itemsCount": len(cart_items),
            "productTotal": total_price,
            "deliveryCharges": 0,
            "convenienceFee": 0,
            "totalAmount": total_price,
        },
    }


def wishlist_response(user):
    items = WishlistItem.objects.filter(user=user).order_by("-created_at")
    return {"items": [wishlist_payload(item) for item in items]}


def ratings_response(user):
    user_ratings = ProductRating.objects.filter(user=user)

    average_rows = (
        ProductRating.objects.values("product_id")
        .annotate(average=Avg("rating"), count=Count("id"))
    )

    return {
        "ratings": {
            str(item.product_id): item.rating
            for item in user_ratings
        },
        "averages": {
            str(row["product_id"]): {
                "average": round(float(row["average"] or 0), 1),
                "count": row["count"],
            }
            for row in average_rows
        },
    }


@csrf_exempt
def signup(request):
    if request.method != "POST":
        return JsonResponse({"message": "Method not allowed"}, status=405)

    data = read_json(request)

    if data is None:
        return JsonResponse({"message": "Invalid JSON"}, status=400)

    name = data.get("name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")
    mobile = data.get("mobile", "").strip()

    if not name or not email or not password or not mobile:
        return JsonResponse({"message": "All fields are required"}, status=400)

    if User.objects.filter(username=email).exists():
        return JsonResponse({"message": "Email already registered"}, status=409)

    try:
        validate_password(password)
    except ValidationError as error:
        return JsonResponse({"message": " ".join(error.messages)}, status=400)

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
        first_name=name,
    )

    Profile.objects.create(user=user, mobile=mobile)

    return JsonResponse(
        {
            "user": user_payload(user),
            "message": "Signup successful. Please login.",
        },
        status=201,
    )


@csrf_exempt
def login(request):
    if request.method != "POST":
        return JsonResponse({"message": "Method not allowed"}, status=405)

    data = read_json(request)

    if data is None:
        return JsonResponse({"message": "Invalid JSON"}, status=400)

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return JsonResponse({"message": "Email and password are required"}, status=400)

    user = authenticate(username=email, password=password)

    if user is None:
        return JsonResponse({"message": "Incorrect email or password"}, status=401)

    auth_login(request, user)

    return JsonResponse({"user": user_payload(user)})


@csrf_exempt
def logout(request):
    if request.method != "POST":
        return JsonResponse({"message": "Method not allowed"}, status=405)

    auth_logout(request)
    return JsonResponse({"message": "Logged out"})


def me(request):
    if request.method != "GET":
        return JsonResponse({"message": "Method not allowed"}, status=405)

    if not request.user.is_authenticated:
        return JsonResponse({"message": "Not authorized"}, status=401)

    return JsonResponse({"user": user_payload(request.user)})


@csrf_exempt
def cart(request):
    auth_error = require_login(request)
    if auth_error:
        return auth_error

    if request.method == "GET":
        return JsonResponse(cart_response(request.user))

    if request.method == "POST":
        data = read_json(request)

        if data is None:
            return JsonResponse({"message": "Invalid JSON"}, status=400)

        payload = product_payload(data)

        if not payload["product_id"] or not payload["title"]:
            return JsonResponse({"message": "Product details are required"}, status=400)

        item, created = CartItem.objects.get_or_create(
            user=request.user,
            product_id=payload["product_id"],
            defaults={
                "title": payload["title"],
                "price": payload["price"],
                "thumbnail": payload["thumbnail"],
                "quantity": 1,
            },
        )

        if not created:
            item.quantity += 1
            item.title = payload["title"]
            item.price = payload["price"]
            item.thumbnail = payload["thumbnail"]
            item.save()

        return JsonResponse(
            {
                "item": cart_payload(item),
                **cart_response(request.user),
            },
            status=201,
        )

    return JsonResponse({"message": "Method not allowed"}, status=405)


@csrf_exempt
def cart_item(request, product_id):
    auth_error = require_login(request)
    if auth_error:
        return auth_error

    try:
        item = CartItem.objects.get(user=request.user, product_id=product_id)
    except CartItem.DoesNotExist:
        return JsonResponse({"message": "Cart item not found"}, status=404)

    if request.method == "PATCH":
        data = read_json(request)

        if data is None:
            return JsonResponse({"message": "Invalid JSON"}, status=400)

        quantity = int(data.get("quantity", item.quantity))

        if quantity < 1:
            item.delete()
            return JsonResponse({
                "message": "Cart item removed",
                **cart_response(request.user),
            })

        item.quantity = quantity
        item.save()

        return JsonResponse({
            "item": cart_payload(item),
            **cart_response(request.user),
        })

    if request.method == "DELETE":
        item.delete()
        return JsonResponse({
            "message": "Cart item removed",
            **cart_response(request.user),
        })

    return JsonResponse({"message": "Method not allowed"}, status=405)


@csrf_exempt
def wishlist(request):
    auth_error = require_login(request)
    if auth_error:
        return auth_error

    if request.method == "GET":
        return JsonResponse(wishlist_response(request.user))

    if request.method == "POST":
        data = read_json(request)

        if data is None:
            return JsonResponse({"message": "Invalid JSON"}, status=400)

        payload = product_payload(data)

        if not payload["product_id"] or not payload["title"]:
            return JsonResponse({"message": "Product details are required"}, status=400)

        item, created = WishlistItem.objects.get_or_create(
            user=request.user,
            product_id=payload["product_id"],
            defaults={
                "title": payload["title"],
                "price": payload["price"],
                "thumbnail": payload["thumbnail"],
            },
        )

        if not created:
            item.delete()

        return JsonResponse({
            **wishlist_response(request.user),
            "active": created,
        })

    return JsonResponse({"message": "Method not allowed"}, status=405)


@csrf_exempt
def ratings(request):
    auth_error = require_login(request)
    if auth_error:
        return auth_error

    if request.method == "GET":
        return JsonResponse(ratings_response(request.user))

    if request.method == "POST":
        data = read_json(request)

        if data is None:
            return JsonResponse({"message": "Invalid JSON"}, status=400)

        product_id = int(data.get("product_id") or data.get("id") or 0)
        rating = int(data.get("rating") or 0)

        if not product_id or rating < 1 or rating > 5:
            return JsonResponse({"message": "Rating must be between 1 and 5"}, status=400)

        ProductRating.objects.update_or_create(
            user=request.user,
            product_id=product_id,
            defaults={"rating": rating},
        )

        return JsonResponse(ratings_response(request.user))

    return JsonResponse({"message": "Method not allowed"}, status=405)


def order_item_payload(item):
    return {
        "product_id": item.product_id,
        "title": item.title,
        "price": float(item.price),
        "quantity": item.quantity,
        "thumbnail": item.thumbnail,
    }


def order_payload(order):
    return {
        "id": order.id,
        "customer_name": order.customer_name,
        "email": order.email,
        "phone": order.phone,
        "address": order.address,
        "total_amount": float(order.total_amount),
        "status": order.status,
        "created_at": order.created_at.isoformat(),
        "items": [
            order_item_payload(item)
            for item in order.items.all()
        ],
    }


@csrf_exempt
def orders(request):
    auth_error = require_login(request)
    if auth_error:
        return auth_error

    if request.method == "GET":
        all_orders = (
            Order.objects.filter(user=request.user)
            .prefetch_related("items")
            .order_by("-created_at")
        )

        return JsonResponse({
            "orders": [
                order_payload(order)
                for order in all_orders
            ]
        })

    if request.method == "POST":
        data = read_json(request)

        if data is None:
            return JsonResponse(
                {"message": "Invalid JSON"},
                status=400
            )

        cart_items = CartItem.objects.filter(user=request.user)

        if not cart_items.exists():
            return JsonResponse(
                {"message": "Cart is empty"},
                status=400
            )

        order = Order.objects.create(
            user=request.user,
            customer_name=data.get("name", ""),
            email=data.get("email", ""),
            phone=data.get("phone", ""),
            address=data.get("address", ""),
            total_amount=sum(
                item.price * item.quantity
                for item in cart_items
            ),
        )

        for item in cart_items:
            OrderItem.objects.create(
                order=order,
                product_id=item.product_id,
                title=item.title,
                price=item.price,
                quantity=item.quantity,
                thumbnail=item.thumbnail,
            )

        cart_items.delete()

        return JsonResponse(
            {
                "message": "Order placed successfully",
                "order": order_payload(order),
            },
            status=201,
        )

    return JsonResponse(
        {"message": "Method not allowed"},
        status=405,
    )