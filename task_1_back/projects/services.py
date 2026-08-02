from django.db import transaction
from django.shortcuts import get_object_or_404
from django.db.models import Q

from accounts.models import User
from .models import ActivityLog, Project, ProjectMember

class ProjectService:

    @staticmethod
    @transaction.atomic
    def create_project(validated_data, owner):

        project = Project.objects.create(
            owner=owner,
            **validated_data
        )
        
        member = ProjectMember.objects.create(
            project=project,
            user=owner,
            role="manager"
        )

        return project
    
    @staticmethod
    def get_project(pk):
        return (
            Project.objects.get(pk=pk)
        )
    
    @staticmethod
    def get_user_projects(user):
        return (
            Project.objects.filter(members__user=user)
            .select_related("owner")
            .distinct()
            .order_by("-created_at")
        )

    @staticmethod
    def get_project_detail(project_id, user):
        project = get_object_or_404(
            Project.objects.select_related("owner").prefetch_related(
                "members",
                "members__user",
            ),
            id=project_id,
        )

        # Allow only project members to view
        if not ProjectMember.objects.filter(
            project=project,
            user=user
        ).exists():
            return None

        return project
    
    @staticmethod
    def update_project(project, validated_data):
        for attr, value in validated_data.items():
            setattr(project, attr, value)
        project.save()
        return project
   
   
    @staticmethod
    @transaction.atomic
    def delete_project(project):
        project.delete()
        
    # @transaction.atomic
    # def add_member(project, user, role):
    #     return ProjectMember.objects.create(
    #     project=project,
    #     user=user,
    #     role=role
    #    )
        
    @staticmethod
    def dashboard(user):
        projects = Project.objects.filter(
            members__user=user
        ).distinct()

        return {
            "total_projects": projects.count(),
            "planning_projects": projects.filter(status="planning").count(),
            "active_projects": projects.filter(status="active").count(),
            "completed_projects": projects.filter(status="completed").count(),
            "archived_projects": projects.filter(status="archived").count(),
        }
   
    @staticmethod
    def get_projects(user, search=None, status=None, ordering="-created_at"):
        projects = Project.objects.filter(members__user=user).distinct()

        if search:
            projects = projects.filter(
                Q(name__icontains=search) |
                Q(description__icontains=search)
            )

        if status:
            projects = projects.filter(status=status)

        return projects.order_by(ordering)
    
    
    
        

class ActivityService:

    @staticmethod
    def log(project,user,action):

        ActivityLog.objects.create(
            project=project,
            user=user,
            action=action
        )

   
class MemberService:

    @staticmethod
    @transaction.atomic
    def add_member(project, username, role):

        user = get_object_or_404(User, username=username)

        if ProjectMember.objects.filter(
            project=project,
            user=user
        ).exists():
            raise Exception("User already exists.")

        return ProjectMember.objects.create(
            project=project,
            user=user,
            role=role
        )

    @staticmethod
    def list_members(project):

        return (
            ProjectMember.objects
            .filter(project=project)
            # .select_related("user")
        )

    @staticmethod
    @transaction.atomic
    def change_role(project, user_id, role):

        member = get_object_or_404(
            ProjectMember,
            project=project,
            user_id=user_id
        )

        member.role = role
        member.save()

        return member

    @staticmethod
    @transaction.atomic
    def remove_member(project, user_id):

        member = get_object_or_404(
            ProjectMember,
            project=project,
            user_id=user_id
        )

        if member.user == project.owner:
            raise Exception("Owner cannot be removed.")

        member.delete()
    
from django.db.models import Count
from .models import Project


class DashboardService:

    @staticmethod
    def get_dashboard(user):

        projects = Project.objects.filter(
            members__user=user
        ).distinct()

        recent_projects = projects.order_by("-created_at")[:5]

        return {
            "statistics": {
                "total_projects": projects.count(),
                "planning": projects.filter(status="planning").count(),
                "active": projects.filter(status="active").count(),
                "completed": projects.filter(status="completed").count(),
                "archived": projects.filter(status="archived").count(),
            },
            "recent_projects": recent_projects,
        }