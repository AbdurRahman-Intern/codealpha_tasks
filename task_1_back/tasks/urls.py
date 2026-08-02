from django.urls import path

from .views import ChangeTaskPriorityAPIView, ChangeTaskStatusAPIView, CreateTaskAPIView, TaskDashboardAPIView, TaskDeleteAPIView, TaskDetailAPIView, TaskListAPIView, TaskUpdateAPIView,AssignTaskAPIView

urlpatterns = [

    path(
        "",
        CreateTaskAPIView.as_view(),
        name="create-task"
    ),
    
    path("list/",TaskListAPIView.as_view(),name="task-list"),
    path("<int:pk>/",TaskDetailAPIView.as_view(),name="task-detail"),
    path("<int:pk>/update/",TaskUpdateAPIView.as_view(),name="task-update"),
    path("<int:pk>/delete/",TaskDeleteAPIView.as_view(),name="task-delete"),
    
        path(
        "<int:pk>/assign/",
        AssignTaskAPIView.as_view(),
        name="assign-task"
       ),

    path(
        "<int:pk>/status/",
        ChangeTaskStatusAPIView.as_view(),
        name="change-status"
    ),

    path(
        "<int:pk>/priority/",
        ChangeTaskPriorityAPIView.as_view(),
        name="change-priority"
    ),
    
    path(
    "dashboard/",
    TaskDashboardAPIView.as_view(),
    name="task-dashboard"
   ),

]