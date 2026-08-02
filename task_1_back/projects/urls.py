from django.urls import path
from .views import ChangeMemberRoleAPIView, DashboardAPIView, ProjectCreateAPIView, ProjectDetailAPIView,ProjectListAPIView, ProjectMembersAPIView, ProjectUpdateAPIView, ProjectDeleteAPIView, RemoveMemberAPIView,AddMemberAPIView

urlpatterns = [
    path("", ProjectCreateAPIView.as_view(), name="project-create"),
    
    # http://127.0.0.1:8000/api/projects/list/?search=Inventory&status=active&ordering=-created_at&page=1
    path("list/", ProjectListAPIView.as_view(), name="project-list"),
    path("<int:pk>/", ProjectDetailAPIView.as_view()),
    path("dashboard/", DashboardAPIView.as_view(), name="dashboard"),
    path("<int:pk>/update/", ProjectUpdateAPIView.as_view()),
    path("<int:pk>/delete/", ProjectDeleteAPIView.as_view()),
    
#     GET
# /api/projects/3/members/

    path(
        # here int:pk is the project id
        "<int:pk>/members/",
        ProjectMembersAPIView.as_view(),
    ),
# POST
# /api/projects/3/members/add/

    path(
        "<int:pk>/members/add/",
        AddMemberAPIView.as_view(),
    ),

    path(
        "<int:pk>/members/<int:user_id>/",
        RemoveMemberAPIView.as_view(),
    ),

# /api/projects/3/members/2/role/
    path(
        "<int:pk>/members/<int:user_id>/role/",
        ChangeMemberRoleAPIView.as_view(),
    ),
]