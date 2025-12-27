from djoser.serializers import UserCreateSerializer
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
User = get_user_model()

# 1. Signup ke liye (User creation)
class UserCreateSerializer(UserCreateSerializer):
    class Meta(UserCreateSerializer.Meta):
        model = User
        # Jo fields aapne maangi thin
        fields = ('id', 'email', 'username', 'password', 'age', 'gender', 'is_superuser')

# 2. Login ke liye (Token + Admin Status)
class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        # Frontend ko ye data milega:
        data['is_admin'] = self.user.is_superuser
        data['username'] = self.user.username
        data['email'] = self.user.email
        return data