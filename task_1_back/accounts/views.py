from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import ChangePasswordSerializer, RegisterSerializer, UpdateProfileSerializer,UserProfileSerializer
from .services import AuthService
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class RegisterAPIView(APIView):

    permission_classes = []

    def post(self, request):

        serializer = RegisterSerializer(data=request.data)
        print(request.data)

        serializer.is_valid(raise_exception=True)

        user = AuthService.register(serializer.validated_data)

        return Response(
            {
                "success": True,
                "message": "User registered successfully.",
                "data": {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                },
            },
            status=status.HTTP_201_CREATED,
        )

class LoginSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        token["username"] = user.username
        token["email"] = user.email

        return token


class LoginAPIView(TokenObtainPairView):
    serializer_class = LoginSerializer
    

class ProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        serializer = UserProfileSerializer(request.user,context={"request": request})

        return Response({
            "success": True,
            "data": serializer.data
        })
        
class UpdateProfileAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request):
        serializer = UpdateProfileSerializer(
            request.user,
            data=request.data,
            partial=True
        )
        

        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response({
            "success": True,
            "message": "Profile updated successfully.",
            "data": serializer.data
        })
        
class ChangePasswordAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = ChangePasswordSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        if not request.user.check_password(
            serializer.validated_data["old_password"]
        ):
            return Response(
                {"message": "Old password is incorrect."},
                status=400,
            )

        request.user.set_password(
            serializer.validated_data["new_password"]
        )
        request.user.save()

        return Response({
            "success": True,
            "message": "Password changed successfully."
        })


class LogoutAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            refresh = request.data["refresh"]
            token = RefreshToken(refresh)
            token.blacklist()

            return Response({
                "success": True,
                "message": "Logged out successfully."
            })

        except Exception:
            return Response(
                {"message": "Invalid refresh token."},
                status=400
            )