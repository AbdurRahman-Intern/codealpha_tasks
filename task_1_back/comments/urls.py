from django.urls import path

from .views import (
    CreateCommentAPIView,
    ListCommentAPIView,
    UpdateCommentAPIView,
    DeleteCommentAPIView,
)

urlpatterns = [

    path(
        "tasks/<int:task_id>/comments/",
        ListCommentAPIView.as_view(),
        name="list-comments"
    ),

    path(
        "tasks/<int:task_id>/comments/create/",
        CreateCommentAPIView.as_view(),
        name="create-comment"
    ),

    path(
        "<int:pk>/update/",
        UpdateCommentAPIView.as_view(),
        name="update-comment"
    ),

    path(
        "<int:pk>/delete/",
        DeleteCommentAPIView.as_view(),
        name="delete-comment"
    ),
]