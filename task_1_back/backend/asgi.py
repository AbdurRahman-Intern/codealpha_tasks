"""
ASGI config for backend project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/6.0/howto/deployment/asgi/
"""

# import os

# from django.core.asgi import get_asgi_application

# os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')

# application = get_asgi_application()


import os
import socketio
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings') 

# 1. Initialize Django ASGI application first
django_asgi_app = get_asgi_application()

# 2. Create the Socket.IO Server instance supporting CORS from your frontend
sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')

# 3. Wrap your Django application with Socket.IO middleware
application = socketio.ASGIApp(sio, other_asgi_app=django_asgi_app)

# ==========================================
# 4. Write your WebRTC Signaling Events here
# ==========================================

@sio.event
async def connect(sid, environ):
    print(f"Frontend connected via Socket.IO! ID: {sid}")

@sio.event
async def disconnect(sid):
    print(f"Frontend disconnected: {sid}")

# Example: When a user enters a Google Meet room
@sio.event
async def join_room(sid, data):
    room_id = data.get('room_id')
    await sio.enter_room(sid, room_id)
    # Notify others in the room
    await sio.emit('user_joined', {'sid': sid}, room=room_id, skip_sid=sid)

# Example: Passing WebRTC video offer/answer details between browsers
@sio.event
async def video_signal(sid, data):
    target_room = data.get('room_id')
    # Broadcast video streams directly to the other peers in the room
    await sio.emit('video_signal_receive', data, room=target_room, skip_sid=sid)
