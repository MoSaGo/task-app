from django.urls import path
from rest_framework_simplejwt.views import  TokenRefreshView
from users.views import UserRegisterView, MyTokenObtainPairView, LogoutView, ProfileView

urlpatterns=[
    path('register/', UserRegisterView.as_view(), name='register'),
    path('login/', MyTokenObtainPairView.as_view(), name='token-obtain-pair'),
    path('refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    path('logout/', LogoutView.as_view(), name='logout'),
    path('profile/', ProfileView.as_view(), name='profile')
]