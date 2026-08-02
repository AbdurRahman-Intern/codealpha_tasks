from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Project,ProjectMember

admin.site.register(Project)
# admin.site.register(ProjectMember)

