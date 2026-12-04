
import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, get_user_model
from rest_framework.authtoken.models import Token

from .models import Movie

User = get_user_model()


# Existing Movie API
def movie_list(request):

    movies = Movie.objects.filter(is_active=True)

    data = []

    for movie in movies:
        data.append({
            "id": movie.id,
            "title": movie.title,
            "genre": movie.genre,
            "description": movie.description,
            "poster": movie.poster,
            "duration": movie.duration,
            "release_date": movie.release_date.strftime("%Y-%m-%d"),
            "is_active": movie.is_active
        })

    return JsonResponse(data, safe=False)


# Signup API
@csrf_exempt
def signup(request):

    if request.method != "POST":
        return JsonResponse({"error": "POST method required"}, status=405)

    try:
        data = json.loads(request.body)

        full_name = data.get("fullName", "").strip()
        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        if not full_name or not email or not password:
            return JsonResponse(
                {"error": "All fields are required"},
                status=400
            )

        if User.objects.filter(email__iexact=email).exists():
            return JsonResponse(
                {"error": "Email already registered"},
                status=400
            )

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=full_name
        )

        token, created = Token.objects.get_or_create(user=user)

        return JsonResponse({
            "message": "Account created successfully",
            "token": token.key,
            "user": {
                "id": user.id,
                "name": user.first_name,
                "email": user.email
            }
        }, status=201)

    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid data"}, status=400)


# Login API
@csrf_exempt
def login(request):

    if request.method != "POST":
        return JsonResponse({"error": "POST method required"}, status=405)

    try:
        data = json.loads(request.body)

        email = data.get("email", "").strip().lower()
        password = data.get("password", "")

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is None:
            return JsonResponse(
                {"error": "Invalid email or password"},
                status=401
            )

        token, created = Token.objects.get_or_create(user=user)

        return JsonResponse({
            "message": "Login successful",
            "token": token.key,
            "user": {
                "id": user.id,
                "name": user.first_name,
                "email": user.email
            }
        })

    except json.JSONDecodeError:
        return JsonResponse({"error": "Invalid data"}, status=400)


# Logout API
@csrf_exempt
def logout(request):

    if request.method != "POST":
        return JsonResponse({"error": "POST method required"}, status=405)

    auth_header = request.headers.get("Authorization", "")

    if not auth_header.startswith("Token "):
        return JsonResponse(
            {"error": "Authentication token required"},
            status=401
        )

    token_key = auth_header.split(" ", 1)[1]

    try:
        token = Token.objects.get(key=token_key)
        token.delete()

        return JsonResponse({"message": "Logout successful"})

    except Token.DoesNotExist:
        return JsonResponse(
            {"error": "Invalid token"},
            status=401
        )
