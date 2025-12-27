from rest_framework import generics, permissions
from rest_framework_simplejwt.views import TokenObtainPairView
from django.contrib.auth import get_user_model
from .serializers import UserCreateSerializer, CustomTokenObtainPairSerializer

User = get_user_model()

# 1. Custom Login View (Zabardasti humara serializer use karega)
class CustomLoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

# 2. Admin Dashboard View (Saare users ki list)
class AdminUserListView(generics.ListAPIView):
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = UserCreateSerializer
    permission_classes = [permissions.IsAdminUser] # Sirf Admin allowed