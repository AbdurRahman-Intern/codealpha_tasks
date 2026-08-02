from django.db import models
from django.conf import settings
from projects.models import Project
class Task(models.Model):

    STATUS = (
        ("todo","To Do"),
        ("progress","In Progress"),
        ("review","Review"),
        ("done","Done"),
    )

    PRIORITY = (
        ("low","Low"),
        ("medium","Medium"),
        ("high","High"),
    )

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="tasks"
    )

    assigned_to = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="todo"
    )

    priority = models.CharField(
        max_length=20,
        choices=PRIORITY,
        default="medium"
    )

    due_date = models.DateField(null=True, blank=True)

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="created_tasks"
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    # class Meta:
    #     ordering = ["priority","due_date"]


class Attachment(models.Model):

    task = models.ForeignKey(
        Task,
        on_delete=models.CASCADE,
        related_name="attachments"
    )

    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    file = models.FileField(upload_to="attachments/")

    uploaded_at = models.DateTimeField(auto_now_add=True)