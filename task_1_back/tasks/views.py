from httpcore import request
from rest_framework.views import APIView

from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from tasks.pagination import TaskPagination

from .serializers import ChangePrioritySerializer, ChangeStatusSerializer, CreateTaskSerializer, DashboardTaskSerializer, TaskDetailSerializer, TaskListSerializer, TaskUpdateSerializer,AssignTaskSerializer, RecentTaskSerializer

from .services import TaskService


class CreateTaskAPIView(APIView):
    """Handle creation of a new task for the authenticated user."""

    permission_classes = [IsAuthenticated]

    def post(self, request):
        # Validate the incoming payload before creating anything.
        serializer = CreateTaskSerializer(
            data=request.data
        )
        print(serializer.is_valid())
        print(serializer.errors)
        print(request.data)
        serializer.is_valid(
            raise_exception=True
        )
        # print(serializer.errors)
        

        # Pass the validated data and the current user to the service layer.
        task = TaskService.create_task(
            serializer.validated_data,
            request.user
        )

        # Return a simple success response with the created task summary.
        return Response(
            {
                "success": True,
                "message": "Task created successfully.",
                "data": {
                    "id": task.id,
                    "title": task.title,
                    "status": task.status,
                    "priority": task.priority
                }
            },
            status=status.HTTP_201_CREATED
        )

class TaskListAPIView(APIView):
    """List tasks for the current user with optional filtering and pagination."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Collect filter values from the query string and ask the service for the data.
        tasks = TaskService.list_tasks(
            user=request.user,
            search=request.GET.get("search"),
            status=request.GET.get("status"),
            priority=request.GET.get("priority"),
            project=request.GET.get("project"),
            assigned_to=request.GET.get("assigned_to"),
            ordering=request.GET.get(
                "ordering",
                "-created_at"
            )
        )

        # Apply pagination before serializing the result.
        paginator = TaskPagination()
        page = paginator.paginate_queryset(
            tasks,
            request
        )
        serializer = TaskListSerializer(
            page,
            many=True
        )
        return paginator.get_paginated_response(
            serializer.data
        )
        
class TaskDetailAPIView(APIView):
    """Return the full details of one task belonging to the authenticated user."""

    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        # Make sure the task exists and is accessible to the current user.
        task = TaskService.get_task(pk, request.user)
        serializer = TaskDetailSerializer(task)
        return Response({
            "success": True,
            "data": serializer.data
        })
        

class TaskUpdateAPIView(APIView):
    """Update an existing task after validating the incoming data."""

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        # Load the task that the current user is allowed to modify.
        task = TaskService.get_task(pk, request.user)
        # print("task", task)

        # Validate the new values before saving them.
        serializer = TaskUpdateSerializer(
            task,
            data=request.data
        )
        if not serializer.is_valid():
            print(serializer.errors) 
            
        serializer.is_valid(raise_exception=True)
     
        # Save the changes through the service layer.
        task = TaskService.update_task(
            task,
            serializer.validated_data
        )
        return Response({
            "success": True,
            "message": "Task updated successfully.",
            "data": TaskDetailSerializer(task).data
        })
        

class TaskDeleteAPIView(APIView):
    """Delete a task that belongs to the authenticated user's accessible projects."""

    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        # Make sure the task exists and is accessible before deleting it.
        task = TaskService.get_task(pk, request.user)

        TaskService.delete_task(task)

        return Response({
            "success": True,
            "message": "Task deleted successfully."
        })
        

class AssignTaskAPIView(APIView):
    """Assign a task to a user who is a member of the same project."""

    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        # Get the task that the current user can access.
        task = TaskService.get_task(
            pk,
            request.user
        )

        # Validate the incoming assignee username.
        serializer = AssignTaskSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        try:
            # Delegate the assignment logic to the service layer.
            task = TaskService.assign_task(
                task,
                serializer.validated_data["username"]
            )

            return Response({
                "success": True,
                "message": "Task assigned successfully.",
                "data": TaskDetailSerializer(task).data
            })
        except ValueError as e:
            # Return a clear error response if the assignment is not allowed.
            return Response(
                {
                    "success": False,
                    "message": str(e)
                },
                status=400
            )
            
            
class ChangeTaskStatusAPIView(APIView):
    """Update the status of an existing task."""

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        # Load the requested task for the current user.
        task = TaskService.get_task(pk, request.user)
        print(task)
        # Validate the new status value.
        serializer = ChangeStatusSerializer(data=request.data)
        # print(request.data)
        # print(repr(request.data.get("status")))

        serializer.is_valid(raise_exception=True)
    
        # Save the new status through the service layer.
        task = TaskService.change_status(
            task,
            serializer.validated_data["status"]
        )

        return Response({
            "success": True,
            "message": "Task status updated successfully.",
            "data": TaskDetailSerializer(task).data
        })
        
class ChangeTaskPriorityAPIView(APIView):
    """Change the priority of a task after validating the input."""

    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        # Make sure the task is accessible before changing its priority.
        task = TaskService.get_task(
            pk,
            request.user
        )

        # Validate the incoming priority value.
        serializer = ChangePrioritySerializer(
            data=request.data
        )
        serializer.is_valid(
            raise_exception=True
        )

        # Apply the priority change through the service layer.
        task = TaskService.change_priority(
            task,
            serializer.validated_data["priority"]
        )
        return Response({
            "success": True,
            "message": "Task priority updated successfully.",
            "data": TaskDetailSerializer(task).data
        })


class TaskDashboardAPIView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):
        dashboard = TaskService.dashboard(
            request.user
        )

        dashboard["my_tasks"] = DashboardTaskSerializer(
            dashboard["my_tasks"],
            many=True
        ).data

        dashboard["recent_tasks"] = DashboardTaskSerializer(
            dashboard["recent_tasks"],
            many=True
        ).data

        dashboard["overdue_tasks"] = DashboardTaskSerializer(
            dashboard["overdue_tasks"],
            many=True
        ).data

        dashboard["due_today"] = DashboardTaskSerializer(
            dashboard["due_today"],
            many=True
        ).data

        dashboard["due_this_week"] = DashboardTaskSerializer(
            dashboard["due_this_week"],
            many=True
        ).data

        return Response({
            "success": True,
            "data": dashboard
        })

    