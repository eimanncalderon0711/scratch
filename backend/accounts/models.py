from django.contrib.auth.models import User
from django.db import models
# Create your models here.

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE ,related_name="profile")

    full_name = models.CharField(max_length=100, blank=True)
    bio = models.TextField(blank=True)
    # avatar = models.ImageField(upload_to="avatars/", blank=True, null=True)
    location = models.CharField(max_length=100, blank=True)
    gender = models.CharField(max_length=20, blank=True)

    def __str__(self):
        return self.user.username