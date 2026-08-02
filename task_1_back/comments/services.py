from django.db import transaction
from django.shortcuts import get_object_or_404

from tasks.models import Task
from .models import Comment


class CommentService:

    @staticmethod
    @transaction.atomic
    def create_comment(task_id, user, validated_data):

        task = get_object_or_404(Task, id=task_id)

        return Comment.objects.create(
            task=task,
            user=user,
            **validated_data
        )

    @staticmethod
    def list_comments(task_id):

        return (
            Comment.objects
            .filter(task_id=task_id)
            .select_related("user")
        )

    @staticmethod
    def get_comment(comment_id):

        return get_object_or_404(
            Comment,
            id=comment_id
        )

    @staticmethod
    @transaction.atomic
    def update_comment(comment, validated_data):

        comment.content = validated_data["content"]
        comment.save()

        return comment

    @staticmethod
    @transaction.atomic
    def delete_comment(comment):

        comment.delete()