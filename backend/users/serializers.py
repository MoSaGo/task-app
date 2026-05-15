from rest_framework import serializers
from rest_framework.exceptions import ValidationError
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

from users.models import User


class UserRegisterSerializer(serializers.ModelSerializer):
    password_confirmation = serializers.CharField(write_only=True, min_length=8)
    class Meta:
        model= User
        fields = ('first_name', 'username', 'email', 'password', 'password_confirmation')
        extra_kwargs = {
            'password' : {'write_only': True, 'min_length':8}
        }
    def validate(self, attrs):
        password = attrs.get('password')
        confirm_password = attrs.pop('password_confirmation', None)

        unexpected_fields = set(self.initial_data) - set(self.fields)
        if unexpected_fields:
            raise serializers.ValidationError(f"Unrecognized fields: {unexpected_fields}")
        if password != confirm_password:
            raise serializers.ValidationError({"password_confirmation": "Las contraseñas no coinciden."})
        return attrs
    
    def create(self, validated_data):
        user=User(
            email = validated_data['email'],
            username = validated_data['email'],
            first_name = validated_data['first_name'],
        )
        user.set_password(validated_data['password'])
        user.save()
        return user


class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    
    def validate(self, attrs):
        unrecognized_fields = set(self.initial_data) - set(self.fields)
        if unrecognized_fields:
            raise serializers.ValidationError(f"Unrecognized fields: {unrecognized_fields}")
        return super().validate(attrs)


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'first_name', 'email')

from rest_framework import serializers # Importa esto


class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()

class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()

