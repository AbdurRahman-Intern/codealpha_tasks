from django.shortcuts import get_object_or_404

from .models import Meeting, MeetingParticipant


class MeetingService:

    @staticmethod
    def create_meeting(validated_data, host):
        return Meeting.objects.create(
            host=host,
            **validated_data
        )

    @staticmethod
    def list_meetings():
        return (
            Meeting.objects
            .select_related("host")
            .order_by("-created_at")
        )

    @staticmethod
    def get_meeting(pk):
        return get_object_or_404(
            Meeting.objects.select_related("host"),
            pk=pk
        )

    @staticmethod
    def update_meeting(meeting, validated_data):
        for field, value in validated_data.items():
            setattr(meeting, field, value)

        meeting.save()

        return meeting

    @staticmethod
    def delete_meeting(meeting):
        meeting.delete()

    @staticmethod
    def join_meeting(id, user):

        meeting = get_object_or_404(
            Meeting,
            id=id
        )

        MeetingParticipant.objects.get_or_create(
            meeting=meeting,
            user=user
        )

        return meeting
    
    @staticmethod
    def get_meeting_by_code(meeting_code, user):

        meeting = get_object_or_404(
            Meeting,
            meeting_code=meeting_code
        )

        # participant, created = MeetingParticipant.objects.get_or_create(
        #     meeting=meeting,
        #     user=user
        # )

        return meeting

        

    @staticmethod
    def leave_meeting(meeting, user):

        MeetingParticipant.objects.filter(
            meeting=meeting,
            user=user
        ).delete()

    @staticmethod
    def get_participants(meeting):

        return (
            MeetingParticipant.objects
            .filter(meeting=meeting)
            .select_related("user")
            .order_by("joined_at")
        )

    @staticmethod
    def get_meeting_by_code(meeting_code):

        return get_object_or_404(
            Meeting,
            meeting_code=meeting_code
        )