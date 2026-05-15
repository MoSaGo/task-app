from rest_framework.response import Response
from tasks.models import Task
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from tasks.serializers import TaskCreateSerializer, TaskDetailSerializer, TaskListSerializer

from rest_framework.viewsets import ModelViewSet

class TaskViewSet(ModelViewSet):
    permission_classes = [IsAuthenticated]
    queryset = Task.objects.all()
    def get_queryset(self):
        return Task.objects.filter(user=self.request.user)

    def get_serializer_class(self):
        if self.action == 'list':
            return TaskListSerializer
        elif self.action == 'retrieve':
            return TaskDetailSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return TaskCreateSerializer
        return TaskDetailSerializer

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


