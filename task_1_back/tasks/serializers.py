from rest_framework import serializers
from .models import Task


class CreateTaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        # {'title': 'Register page design', 'description': 'Designing the register page', 'project': '3', 'status': 'todo', 'priority': 'high', 'due_date': '2026-07-21', 'assigned_to': 'abdur'}
        fields = [
            "title",
            "description",
            "project",
            "status",
            "priority",
            "due_date",
            "assigned_to",
        ]

    # def validate(self, attrs):
    #     project = attrs['project']
     
    #     assigned_to = attrs['assigned_to']
        
    #     if assigned_to:

    #         if not project.members.filter(
    #             user=assigned_to
    #         ).exists():

    #             raise serializers.ValidationError(
    #                 "Assigned user is not a project member."
    #             )

    #     return attrs
    

class TaskListSerializer(serializers.ModelSerializer):

    project = serializers.CharField(source="project.id")
    project_name = serializers.CharField(source="project.name")
    assigned_to = serializers.CharField(source="assigned_to.username", default=None)
    assigned_to_id = serializers.CharField(source="assigned_to.id", default=None)

    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "project",
            "assigned_to",
            "assigned_to_id",
            "status",
            "priority",
            "due_date",
            "created_at",
            "project_name",
        ]
        
class TaskDetailSerializer(serializers.ModelSerializer):

    project = serializers.CharField(source="project.name")
    project_id = serializers.CharField(source="project.id")
    created_by = serializers.CharField(source="created_by.username")
    assigned_to = serializers.CharField(
        source="assigned_to.username",
        allow_null=True
    )
    assigned_to_id = serializers.CharField(
        source="assigned_to.id",
        allow_null=True
    )

    class Meta:
        model = Task
        fields = "__all__"
        

class TaskUpdateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Task
        fields = [
            "title",
            "description",
            "assigned_to",
            "status",
            "priority",
            "due_date",
        ]
        



class AssignTaskSerializer(serializers.Serializer):
    username = serializers.CharField()


class ChangeStatusSerializer(serializers.Serializer):

    status = serializers.ChoiceField(
        choices=Task.STATUS
    )
    


class ChangePrioritySerializer(serializers.Serializer):

    priority = serializers.ChoiceField(
        choices=Task.PRIORITY
    )
    
    


class RecentTaskSerializer(serializers.ModelSerializer):

    project = serializers.CharField(source="project.name")

    class Meta:
        model = Task
        fields = [
            "id",
            "title",
            "project",
            "status",
            "priority",
            "due_date",
            "created_at",
        ]

class DashboardTaskSerializer(serializers.ModelSerializer):

    project = serializers.CharField(
        source="project.name"
    )

    assigned_to = serializers.CharField(
        source="assigned_to.username",
        allow_null=True
    )

    class Meta:

        model = Task

        fields = [

            "id",
            "title",
            "project",
            "assigned_to",
            "status",
            "priority",
            "due_date"
        ]