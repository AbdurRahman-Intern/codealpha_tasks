from django.urls import path

from .views import (
    MeetingCreateAPIView,
    MeetingListAPIView,
    MeetingDetailAPIView,
    MeetingUpdateAPIView,
    MeetingDeleteAPIView,
    JoinMeetingAPIView,
    LeaveMeetingAPIView,
    ParticipantListAPIView,
)

urlpatterns = [

    path("", MeetingCreateAPIView.as_view()),
    path("list/", MeetingListAPIView.as_view()),

    path("<int:pk>/", MeetingDetailAPIView.as_view()),
    path("<int:pk>/update/", MeetingUpdateAPIView.as_view()),
    path("<int:pk>/delete/", MeetingDeleteAPIView.as_view()),

    path("<int:pk>/join/", JoinMeetingAPIView.as_view()),
    path("<int:pk>/leave/", LeaveMeetingAPIView.as_view()),

    path("<int:pk>/participants/", ParticipantListAPIView.as_view()),
]