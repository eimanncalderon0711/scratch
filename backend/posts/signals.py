from django.db.models.signals import post_save
from django.dispatch import receiver
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from .models import Post
from .serializers import PostSerializer

@receiver(post_save, sender=Post)
def broadcast_post_created(sender, instance, created, **kwargs):
    if created:
        data = PostSerializer(instance).data
        # channel_layer = get_channel_layer()
        
        # async_to_sync(channel_layer.group_send)(
        #     "posts",
        #     {
        #         "type": "post_created",
        #         "post": data
        #     }
        # )