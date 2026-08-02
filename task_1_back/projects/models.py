from django.db import models
from django.conf import settings

class Project(models.Model):

    STATUS = (
        ("planning","Planning"),
        ("active","Active"),
        ("completed","Completed"),
        ("archived","Archived"),
    )

    name = models.CharField(max_length=200)
    description = models.TextField()

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="owned_projects"
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS,
        default="planning"
    )

    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return self.name
    
    
    
class ProjectMember(models.Model):

    ROLE = (
        ("manager","Manager"),
        ("developer","Developer"),
        ("tester","Tester"),
        ("viewer","Viewer"),
    )

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name="members"
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    role = models.CharField(max_length=20, choices=ROLE)

    joined_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("project","user")


class ActivityLog(models.Model):

    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    action = models.CharField(max_length=255)

    created_at = models.DateTimeField(auto_now_add=True)