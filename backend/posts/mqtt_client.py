import json
import paho.mqtt.client as mqtt
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer

MQTT_BROKER = "broker.mqttdashboard.com"
MQTT_TOPIC = "wokwi-weather"

channel_layer = get_channel_layer()


def on_connect(client, userdata, flags, rc):
    print("Connected to MQTT")
    client.subscribe(MQTT_TOPIC)


def on_message(client, userdata, msg):
    try:
        payload = msg.payload.decode().strip()

        if not payload:
            return  # ignore empty messages

        data = json.loads(payload)

        print("Received:", data)

        async_to_sync(channel_layer.group_send)(
            "posts",
            {
                "type": "post_created",
                "post": data
            }
        )

    except Exception as e:
        print("Ignored non-JSON message:", msg.payload)


def start():
    client = mqtt.Client()
    client.on_connect = on_connect
    client.on_message = on_message

    client.connect(MQTT_BROKER, 1883, 60)
    client.loop_forever()