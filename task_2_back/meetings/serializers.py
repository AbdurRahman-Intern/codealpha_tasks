from rest_framework import serializers
from .models import Meeting,MeetingParticipant


class CreateMeetingSerializer(serializers.ModelSerializer):

    scheduled_at = serializers.DateTimeField()

    class Meta:
        model = Meeting
        fields = [
            "title",
            "description",
            "scheduled_at",
            "duration",
            "visibility",
        ]

class MeetingListSerializer(serializers.ModelSerializer):

    host = serializers.CharField(source="host.username")

    class Meta:
        model = Meeting
        fields = [
            "id",
            "title",
            "meeting_code",
            "scheduled_at",
            "duration",
            "visibility",
            "status",
            "host",
        ]
        
class MeetingDetailSerializer(serializers.ModelSerializer):

    host = serializers.CharField(source="host.username")

    class Meta:
        model = Meeting
        fields = "__all__"
    
class JoinMeetingSerializer(serializers.Serializer):

    id = serializers.UUIDField()

class ParticipantSerializer(serializers.ModelSerializer):

    username = serializers.CharField(source="user.username")

    class Meta:
        model = MeetingParticipant
        fields = [
            "id",
            "username",
            "joined_at",
        ]