from .models import User
from rest_framework_simplejwt.tokens import RefreshToken

class AccountService:
    @staticmethod
    def register_user(validated_data):
        password = validated_data.pop('password')
        user = User.objects.create(**validated_data)
        user.set_password(password)
        user.save()
        return user
    
    @staticmethod
    def login(user):
        refresh = RefreshToken.for_user(user)
        return {
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
            }
        }
    @staticmethod
    def get_curent_user(user):
        return user