from django.db import models
from django.conf import settings
import uuid


class Meeting(models.Model):

    STATUS = (
        ("scheduled", "Scheduled"),
        ("live", "Live"),
        ("ended", "Ended"),
    )

    VISIBILITY = (
        ("private", "Private"),
        ("team", "Team"),
        ("public", "Public"),
    )

    title = models.CharField(max_length=255)

    description = models.TextField(
        blank=True
    )

    host = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="meetings"
    )

    meeting_code = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False
    )

    scheduled_at = models.DateTimeField()

    duration = models.PositiveIntegerField(
        default=30,
        help_text="Duration in minutes"
    )

    visibility = models.CharField(
        max_length=20,
        choices=VISIBILITY,
        default="private"
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="scheduled"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-scheduled_at"]

    def __str__(self):
        return self.title


class MeetingParticipant(models.Model):

    meeting = models.ForeignKey(
        Meeting,
        on_delete=models.CASCADE,
        related_name="participants"
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    joined_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("meeting", "user")

    def __str__(self):
        return f"{self.user.username} - {self.meeting.title}"