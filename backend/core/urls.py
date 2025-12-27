from django.contrib import admin
from django.urls import path, include
from accounts.views import CustomLoginView, AdminUserListView # 👈 Dono Import kiye

urlpatterns = [
    path('admin/', admin.site.urls),
    path('auth/', include('djoser.urls')), 
    # path('auth/', include('djoser.urls.jwt')), <-- ISAY MAT USE KAREIN AB
    
    # 👇 Humara Naya Login URL
    path('api/login/', CustomLoginView.as_view(), name='custom_login'),
    
    # 👇 Admin Dashboard URL
    path('api/admin/users/', AdminUserListView.as_view(), name='admin_users'),
]