from tasks.models import Task
from rest_framework import serializers


class TaskCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ('id', 'title', 'description', 'is_completed', 'created_at')
        extra_kwargs = {
            'id': {'read_only': True},
            'created_at': {'read_only': True},
        }
    def validate(self, attrs):
        unexpected_fields = set(self.initial_data.keys()) - set(self.fields.keys())
        if unexpected_fields:
            raise serializers.ValidationError(f"Unrecognized fields: {unexpected_fields}")
        return attrs

class TaskListSerializer(serializers.ModelSerializer):
    created_at = serializers.DateTimeField(read_only=True)
    class Meta:
        model = Task
        fields = ('id', 'title', 'description', 'is_completed', 'created_at')

class TaskDetailSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.first_name', read_only=True)
    
    class Meta:
        model = Task
        fields = ('id', 'title', 'description', 'is_completed', 'created_at', 'user_name')
        read_only_fields = ('id', 'created_at', 'user_name')





