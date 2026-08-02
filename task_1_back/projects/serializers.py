from rest_framework import serializers
from .models import Project, ProjectMember
from accounts.models import User


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "description",
            "status",
            "start_date",
            "end_date",
        ]
        read_only_fields = ["id"]
        



    
class ProjectMemberSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username")

    class Meta:
        model = ProjectMember
        fields = [
            "id",
            "username",
            "role",
            "joined_at",
        ]

class ProjectListSerializer(serializers.ModelSerializer):

    owner = serializers.CharField(source="owner.username")
    members = ProjectMemberSerializer(many=True)
    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "description",
            "status",
            "owner",
            "start_date",
            "end_date",
            "members",
        ]

class ProjectDetailSerializer(serializers.ModelSerializer):
    owner = serializers.CharField(source="owner.username")
    members = ProjectMemberSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = [
            "id",
            "name",
            "description",
            "status",
            "owner",
            "start_date",
            "end_date",
            "created_at",
            "members",
        ]

class ProjectUpdateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Project
        fields = [
            "name",
            "description",
            "status",
            "start_date",
            "end_date",
        ]
        
class AddMemberSerializer(serializers.Serializer):

    username = serializers.CharField()
    role = serializers.ChoiceField(
        choices=[
            "manager",
            "developer",
            "tester",
            "viewer",
        ]
    )


class MemberSerializer(serializers.ModelSerializer):

    username = serializers.CharField(source="user.username")
    id = serializers.CharField(source="user.id")
    profile_image = serializers.CharField(source="user.profile_image")
    email = serializers.CharField(source="user.email")

    class Meta:
        model = ProjectMember
        fields = [
            "id",
            "username",
            "role",
            "joined_at",
            "profile_image",
            "email"
        ]


class UpdateMemberRoleSerializer(serializers.Serializer):

    role = serializers.ChoiceField(
        choices=[
            "manager",
            "developer",
            "tester",
            "viewer",
        ]
    )