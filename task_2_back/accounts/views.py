from rest_framework import generics
from .serializers import RegisterSerializer, LoginSerializer, UserSerializer
from .services import AccountService
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated

class RegisterAPI(generics.CreateAPIView):
     # 1. Tell it exactly what serializer to use
    serializer_class = RegisterSerializer
    print(serializer_class)
    
    # 2. Tell it to skip login/token checks for this specific endpoint
    permission_classes = [] 
     # Add this temporarily to debug:
    # def create(self, request, *args, **kwargs):
    #     serializer = self.get_serializer(data=request.data)
    #     if not serializer.is_valid():
    #         print("❌ VALIDATION FAILED! The errors are:")
    #         print(serializer.errors)  # This will print the exact issue to your terminal
    #     return super().create(request, *args, **kwargs)


class LoginAPIView(generics.GenericAPIView):
    serializer_class = LoginSerializer
    permission_classes = []  # Allow unauthenticated users to access this view

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        
        serializer.is_valid(raise_exception=True)
        
        user = serializer.validated_data['user']
        
        token_data = AccountService.login(user)
        
        return Response(token_data)
class CurrentUserAPIView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self,request):
        
        user = AccountService.get_curent_user(request.user)
        
        serializer = UserSerializer(user)
        
        return Response({
            "success": True,
            "user": serializer.data
        })
        