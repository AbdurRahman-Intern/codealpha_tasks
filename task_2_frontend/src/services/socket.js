import { io } from "socket.io-client";
import { SOCKET_URL } from "../constants/api";

// Thin wrapper around socket.io-client so the rest of the app never touches
// the socket library directly. No backend logic lives here — this only
// defines the frontend contract your Django Channels / DRF backend must satisfy.
let socket = null;

export const connect = (token) => {
  if (socket?.connected) return socket;

  socket = io(SOCKET_URL, {
    auth: { token },
    transports: ["websocket"],
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: 5,
  });

  return socket;
};

export const disconnect = () => {
  socket?.disconnect();
  socket = null;
};

export const emit = (event, payload) => {
  if (!socket) throw new Error("Socket not connected. Call connect() first.");
  socket.emit(event, payload);
};

export const listen = (event, callback) => {
  if (!socket) throw new Error("Socket not connected. Call connect() first.");
  socket.on(event, callback);
  // returns an unsubscribe function for easy cleanup in useEffect
  return () => socket.off(event, callback);
};

export const getSocket = () => socket;

// Suggested event names your backend should emit/consume:
// "chat:message", "chat:typing", "meeting:participant-joined",
// "meeting:participant-left", "meeting:raise-hand", "notification:new",
// "webrtc:offer", "webrtc:answer", "webrtc:ice-candidate"
