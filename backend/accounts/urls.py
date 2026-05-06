from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProfileView, MeView

urlpatterns = [
    path("profile/", ProfileView.as_view(), name="profile"),
    path("me/", MeView.as_view(), name="me"),
]