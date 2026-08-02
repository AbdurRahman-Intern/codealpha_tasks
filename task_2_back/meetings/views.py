from urllib import request

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .serializers import (
    CreateMeetingSerializer,
    MeetingListSerializer,
    MeetingDetailSerializer,
    JoinMeetingSerializer,
    ParticipantSerializer,
)

from .services import MeetingService


class MeetingCreateAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = CreateMeetingSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        meeting = MeetingService.create_meeting(
            serializer.validated_data,
            request.user
        )

        return Response({
            "success": True,
            "message": "Meeting created successfully.",
            "data": MeetingDetailSerializer(meeting).data
        }, status=status.HTTP_201_CREATED)


class MeetingListAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        meetings = MeetingService.list_meetings()

        serializer = MeetingListSerializer(
            meetings,
            many=True
        )

        return Response({
            "success": True,
            "data": serializer.data
        })


class MeetingDetailAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        meeting = MeetingService.get_meeting(pk)

        serializer = MeetingDetailSerializer(meeting)

        return Response({
            "success": True,
            "data": serializer.data
        })


class MeetingUpdateAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        meeting = MeetingService.get_meeting(pk)

        serializer = CreateMeetingSerializer(
            meeting,
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        meeting = MeetingService.update_meeting(
            meeting,
            serializer.validated_data
        )

        return Response({
            "success": True,
            "message": "Meeting updated successfully.",
            "data": MeetingDetailSerializer(meeting).data
        })


class MeetingDeleteAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        meeting = MeetingService.get_meeting(pk)

        MeetingService.delete_meeting(meeting)

        return Response({
            "success": True,
            "message": "Meeting deleted successfully."
        }, status=status.HTTP_204_NO_CONTENT)


class JoinMeetingAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        # serializer = JoinMeetingSerializer(data=request.data)
        # print(serializer.data)
        # serializer.is_valid(raise_exception=True)

        meeting = MeetingService.join_meeting(
            pk,
            request.user
        )

        return Response({
            "success": True,
            "message": "Joined meeting successfully.",
            "data": MeetingDetailSerializer(meeting).data
        }, status=status.HTTP_200_OK)


class LeaveMeetingAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        meeting = MeetingService.get_meeting(pk)

        MeetingService.leave_meeting(
            meeting,
            request.user
        )

        return Response({
            "success": True,
            "message": "Left meeting successfully."
        })


class ParticipantListAPIView(APIView):

    # permission_classes = [IsAuthenticated]

    def get(self, request, pk):

        meeting = MeetingService.get_meeting(pk)

        participants = MeetingService.get_participants(
            meeting
        )
        serializer = ParticipantSerializer(
            participants,
            many=True
        )

        return Response({
            "success": True,
            "data": serializer.data
        })
