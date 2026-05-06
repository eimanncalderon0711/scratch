from django.apps import AppConfig
import threading
import os


class PostsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'posts'

    def ready(self):
        import posts.signals  # keep your existing signals

        # prevent double thread in dev
        if os.environ.get('RUN_MAIN') != 'true':
            return

        from .mqtt_client import start

        thread = threading.Thread(target=start)
        thread.daemon = True
        thread.start()