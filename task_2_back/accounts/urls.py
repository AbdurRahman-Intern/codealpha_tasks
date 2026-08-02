from .views import LoginAPIView, RegisterAPI,CurrentUserAPIView
from django.urls import path

urlpatterns = [
    path('register/', RegisterAPI.as_view(), name='register'),
    path('login/', LoginAPIView.as_view(), name='login'),
    path("me/", CurrentUserAPIView.as_view(), name="current-user"),
]