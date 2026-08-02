from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .pagination import ProjectPagination
from .serializers import MemberSerializer, ProjectDetailSerializer, ProjectListSerializer, ProjectSerializer, ProjectUpdateSerializer,AddMemberSerializer, UpdateMemberRoleSerializer
from .services import MemberService, ProjectService, DashboardService


class ProjectCreateAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = ProjectSerializer(data=request.data)
        # print(request.data)
        serializer.is_valid(raise_exception=True)

        project = ProjectService.create_project(
            serializer.validated_data,
            request.user
        )

        return Response(
            {
                "success": True,
                "message": "Project created successfully.",
                "data": ProjectSerializer(project).data,
            },
            status=status.HTTP_201_CREATED,
        )
        


# class ProjectListAPIView(APIView):

#     permission_classes = [IsAuthenticated]

#     def get(self, request):

#         projects = ProjectService.get_user_projects(request.user)

#         serializer = ProjectListSerializer(
#             projects,
#             many=True
#         )

#         return Response({
#             "success": True,
#             "data": serializer.data
#         })


class ProjectListAPIView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):

        projects = ProjectService.get_projects(
            request.user,
            search=request.GET.get("search"),
            status=request.GET.get("status"),
            ordering=request.GET.get("ordering", "-created_at")
        )
        paginator = ProjectPagination()

        page = paginator.paginate_queryset(
            projects,
            request
        )

        serializer = ProjectListSerializer(
            page,
            many=True
        )

        return paginator.get_paginated_response(
            serializer.data
        )

class ProjectDetailAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        project = ProjectService.get_project_detail(pk, request.user)

        if project is None:
            return Response(
                {
                    "success": False,
                    "message": "You do not have permission to view this project."
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = ProjectDetailSerializer(project)

        return Response(
            {
                "success": True,
                "data": serializer.data,
            }
        )


class ProjectUpdateAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):

        project = ProjectService.get_project(pk)

        # Only Owner can update
        if project.owner != request.user:
            return Response(
                {
                    "success": False,
                    "message": "Only owner can update project."
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = ProjectUpdateSerializer(
            project,
            data=request.data,
            partial=True
        )
        print(request.data)

        serializer.is_valid(raise_exception=True)

        project = ProjectService.update_project(
            project,
            serializer.validated_data
        )

        return Response({
            "success": True,
            "message": "Project updated successfully.",
            "data": ProjectSerializer(project).data
        })

# def put(self, request, pk):
#     project = ProjectService.get_project_detail(pk, request.user)

#     if project is None:
#         return Response(
#             {"message": "Not allowed"},
#             status=403
#         )

#     serializer = ProjectSerializer(
#         project,
#         data=request.data,
#         partial=True
#     )

#     serializer.is_valid(raise_exception=True)

#     project = ProjectService.update_project(
#         project,
#         serializer.validated_data
#     )

#     return Response(ProjectSerializer(project).data)



class ProjectDeleteAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):

        project = ProjectService.get_project(pk)

        if project.owner != request.user:
            return Response(
                {
                    "success": False,
                    "message": "Only owner can delete project."
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        ProjectService.delete_project(project)

        return Response(
            {
                "success": True,
                "message": "Project deleted successfully."
            },
            status=status.HTTP_200_OK,
        )


class DashboardAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        data = ProjectService.dashboard(request.user)

        return Response({
            "success": True,
            "data": data
        })

class AddMemberAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        project = ProjectService.get_project_detail(pk, request.user)
        
        if project.owner != request.user:
            return Response(
                {"message":"Only owner can add members."},
                status=403
            )
        
        serializer = AddMemberSerializer(data=request.data)
        print(serializer)

        serializer.is_valid(raise_exception=True)

        member = MemberService.add_member(
            project,
            serializer.validated_data["username"],
            serializer.validated_data["role"],
        )

        return Response({
            "success":True,
            "message":"Member added successfully.",
            "member":MemberSerializer(member).data
        })
        

class ProjectMembersAPIView(APIView):

    permission_classes=[IsAuthenticated]

    def get(self,request,pk):

        project = ProjectService.get_project(pk)
        # print(project)
        members = MemberService.list_members(project)
    
        serializer = MemberSerializer(
            members,
            many=True,
        )
    
        return Response({
            "success":True,
            "data":serializer.data
        })

class ChangeMemberRoleAPIView(APIView):

    permission_classes=[IsAuthenticated]

    def patch(self,request,pk,user_id):

        project = ProjectService.get_project(pk)

        serializer = UpdateMemberRoleSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        member = MemberService.change_role(
            project,
            user_id,
            serializer.validated_data["role"]
        )

        return Response({
            "success":True,
            "message":"Role updated.",
            "member":MemberSerializer(member).data
        })
        
class RemoveMemberAPIView(APIView):

    permission_classes=[IsAuthenticated]

    def delete(self,request,pk,user_id):

        project = ProjectService.get_project(pk)

        MemberService.remove_member(
            project,
            user_id
        )

        return Response({
            "success":True,
            "message":"Member removed."
        })
    
class DashboardAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        dashboard = DashboardService.get_dashboard(
            request.user
        )

        serializer = ProjectListSerializer(
            dashboard["recent_projects"],
            many=True
        )

        return Response({
            "success": True,
            "statistics": dashboard["statistics"],
            "recent_projects": serializer.data
        })
        



