from django.db import models
from django.contrib.auth.models import AbstractUser


class User(AbstractUser):
    first_name = models.CharField(blank=False, null=False)
    email = models.EmailField(blank=False, null=False, unique=True)
    
    def __str__(self):
        return self.username

