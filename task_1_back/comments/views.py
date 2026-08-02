from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .serializers import (
    CommentSerializer,
    CreateCommentSerializer
)

from .services import CommentService

class CreateCommentAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, task_id):

        serializer = CreateCommentSerializer(
            data=request.data
        )
        print(serializer.is_valid())
        print(serializer.errors)
        print(request.data)
        serializer.is_valid(raise_exception=True)

        comment = CommentService.create_comment(
            task_id,
            request.user,
            serializer.validated_data
        )

        return Response(
            {
                "success": True,
                "message": "Comment added successfully.",
                "data": CommentSerializer(comment).data
            },
            status=status.HTTP_201_CREATED
        )


class ListCommentAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, task_id):

        comments = CommentService.list_comments(
            task_id
        )

        serializer = CommentSerializer(
            comments,
            many=True
        )

        return Response({
            "success": True,
            "data": serializer.data
        })


class UpdateCommentAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        comment = CommentService.get_comment(pk)

        if comment.user != request.user:
            return Response(
                {
                    "success": False,
                    "message": "Permission denied."
                },
                status=403
            )

        serializer = CreateCommentSerializer(
            comment,
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        comment = CommentService.update_comment(
            comment,
            serializer.validated_data
        )

        return Response({
            "success": True,
            "message": "Comment updated successfully.",
            "data": CommentSerializer(comment).data
        })


class DeleteCommentAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        comment = CommentService.get_comment(pk)

        if comment.user != request.user:
            return Response(
                {
                    "success": False,
                    "message": "Permission denied."
                },
                status=403
            )
        CommentService.delete_comment(comment)
        return Response({
            "success": True,
            "message": "Comment deleted successfully."
        })
