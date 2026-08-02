from datetime import timedelta
from time import timezone
import datetime

from django.db import transaction
from django.db.models import Q, Count
from jsonschema import ValidationError
from .models import Task
from django.shortcuts import get_object_or_404
from accounts.models import User


class TaskService:
    """Service layer for handling task-related business logic."""

    @staticmethod
    @transaction.atomic
    def create_task(validated_data, user):
        # Create a new task and attach the current user as the creator.
        task = Task.objects.create(
            created_by=user,
            **validated_data
        )
        return task

    @staticmethod
    def list_tasks(
        user,
        search=None,
        status=None,
        priority=None,
        project=None,
        assigned_to=None,
        ordering="-created_at"
    ):
        # Only return tasks that belong to projects where the current user is a member.
        tasks = (
            Task.objects
            .select_related(
                "project",
                "assigned_to",
                "created_by"
            )
            .filter(project__members__user=user)
            .distinct()
        )

        # Search across the title and description when a keyword is provided.
        if search:
            tasks = tasks.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search)
            )

        # Apply optional filters for status, priority, project, and assignee.
        if status:
            tasks = tasks.filter(status=status)

        if priority:
            tasks = tasks.filter(priority=priority)

        if project:
            tasks = tasks.filter(project_id=project)

        if assigned_to:
            tasks = tasks.filter(
                assigned_to__username=assigned_to
            )

        # Keep the ordering safe by allowing only a small set of valid values.
        allowed_ordering = [
            "created_at",
            "-created_at",
            "due_date",
            "-due_date",
            "priority",
            "-priority",
        ]
        if ordering not in allowed_ordering:
            ordering = "-created_at"

        return tasks.order_by(ordering)

    @staticmethod
    def get_task(task_id, user):
        # Fetch one task only if it belongs to a project that the user can access.
        task = (
            Task.objects
            .select_related(
                "project",
                "assigned_to",
                "created_by"
            )
            .filter(
                id=task_id,
                project__members__user=user
            )
            .first()
        )
        return task

    @staticmethod
    @transaction.atomic
    def update_task(task, validated_data):
        # Apply each validated field to the task and save the changes.
        for attr, value in validated_data.items():
            setattr(task, attr, value)
        task.save()
        return task

    @staticmethod
    @transaction.atomic
    def delete_task(task):
        # Remove the task permanently from the database.
        task.delete()

    @staticmethod
    @transaction.atomic
    def assign_task(task, username):
        # Load the requested user and ensure they are part of the same project.
        user = get_object_or_404(
            User,
            username=username
        )

        if not task.project.members.filter(
            user=user
        ).exists():
            raise ValidationError(
                "User is not a member of this project."
            )

        task.assigned_to = user
        task.save()

        return task

    @staticmethod
    @transaction.atomic
    def change_status(task, status):
        # Update the task status and persist the change.
        task.status = status
        task.save()

        return task

    @staticmethod
    @transaction.atomic
    def change_priority(task, priority):
        # Update the task priority and persist the change.
        task.priority = priority
        task.save()

        return task

    @staticmethod
    def dashboard(user):
        today = datetime.date.today()
        week = today + timedelta(days=7)
        tasks = (
            Task.objects
            .filter(project__members__user=user)
            .select_related(
                "project",
                "assigned_to",
                "created_by"
            )
            .distinct()
        )
        total = tasks.count()
        done = tasks.filter(status="done").count()
        completion = 0
        if total:
            completion = round((done / total) * 100, 2)
        return {
            "statistics": {
                "total_tasks": total,
                "todo": tasks.filter(
                    status="todo"
                ).count(),
                
                "in_progress": tasks.filter(
                    status="in_progress"
                ).count(),
                
                "done": done,
                
                "high_priority": tasks.filter(
                    priority="high"
                ).count(),

                "medium_priority": tasks.filter(
                    priority="medium"
                ).count(),

                "low_priority": tasks.filter(
                    priority="low"
                ).count(),

                "completion_percentage": completion

            },
            "my_tasks":
                tasks.filter(
                    assigned_to=user
                )[:5],
            "recent_tasks":
                tasks.order_by(
                    "-created_at"
                )[:5],

            "overdue_tasks":
                tasks.filter(
                    due_date__lt=today
                ).exclude(
                    status="done"
                )[:5],

            "due_today":
                tasks.filter(
                    due_date=today
                )[:5],

            "due_this_week":
                tasks.filter(
                    due_date__gte=today,
                    due_date__lte=week
                )[:5],

            "status_chart":
                tasks.values("status")
                .annotate(total=Count("id")),

            "priority_chart":
                tasks.values("priority")
                .annotate(total=Count("id")),

            "project_chart":
                tasks.values("project__name")
                .annotate(total=Count("id"))
        }
      