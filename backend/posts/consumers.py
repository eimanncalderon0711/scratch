import json
from channels.generic.websocket import AsyncWebsocketConsumer


class PostConsumer(AsyncWebsocketConsumer):

    async def connect(self):
        self.group_name = "posts"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        pass  # frontend will NOT send much here for now

    async def post_created(self, event):
        await self.send(text_data=json.dumps({
            "type": "post_created",
            "post": event["post"]
        }))