import { emit, listen } from "./socket";

// Frontend-only WebRTC signaling + peer connection management.
// Signaling messages are relayed through socket.js; your backend only needs
// to forward "webrtc:offer" / "webrtc:answer" / "webrtc:ice-candidate" events
// between participants in the same meeting room — no media ever touches it.

const ICE_SERVERS = {
  iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
};

const peerConnections = new Map(); // peerId -> RTCPeerConnection
let localStream = null;
let screenStream = null;

export const getLocalStream = async ({ video = true, audio = true } = {}) => {
  localStream = await navigator.mediaDevices.getUserMedia({ video, audio });
  return localStream;
};

export const createPeerConnection = (peerId, { onRemoteStream, onIceCandidate } = {}) => {
  const pc = new RTCPeerConnection(ICE_SERVERS);

  localStream?.getTracks().forEach((track) => pc.addTrack(track, localStream));

  pc.onicecandidate = (event) => {
    if (event.candidate) {
      onIceCandidate?.(event.candidate);
      emit("webrtc:ice-candidate", { peerId, candidate: event.candidate });
    }
  };

  pc.ontrack = (event) => {
    onRemoteStream?.(event.streams[0]);
  };

  peerConnections.set(peerId, pc);
  return pc;
};

export const startCall = async (peerId, callbacks) => {
  const pc = createPeerConnection(peerId, callbacks);
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  emit("webrtc:offer", { peerId, offer });
  return pc;
};

export const answerCall = async (peerId, offer, callbacks) => {
  const pc = createPeerConnection(peerId, callbacks);
  await pc.setRemoteDescription(new RTCSessionDescription(offer));
  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
  emit("webrtc:answer", { peerId, answer });
  return pc;
};

export const handleRemoteAnswer = async (peerId, answer) => {
  const pc = peerConnections.get(peerId);
  await pc?.setRemoteDescription(new RTCSessionDescription(answer));
};

export const handleRemoteIceCandidate = async (peerId, candidate) => {
  const pc = peerConnections.get(peerId);
  await pc?.addIceCandidate(new RTCIceCandidate(candidate));
};

export const shareScreen = async () => {
  screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
  const screenTrack = screenStream.getVideoTracks()[0];

  peerConnections.forEach((pc) => {
    const sender = pc.getSenders().find((s) => s.track?.kind === "video");
    sender?.replaceTrack(screenTrack);
  });

  screenTrack.onended = () => stopScreenShare();
  return screenStream;
};

export const stopScreenShare = () => {
  const cameraTrack = localStream?.getVideoTracks()[0];
  peerConnections.forEach((pc) => {
    const sender = pc.getSenders().find((s) => s.track?.kind === "video");
    if (cameraTrack) sender?.replaceTrack(cameraTrack);
  });
  screenStream?.getTracks().forEach((track) => track.stop());
  screenStream = null;
};

export const toggleCamera = (enabled) => {
  localStream?.getVideoTracks().forEach((track) => (track.enabled = enabled));
};

export const toggleMicrophone = (enabled) => {
  localStream?.getAudioTracks().forEach((track) => (track.enabled = enabled));
};

export const leaveCall = () => {
  peerConnections.forEach((pc) => pc.close());
  peerConnections.clear();
  localStream?.getTracks().forEach((track) => track.stop());
  screenStream?.getTracks().forEach((track) => track.stop());
  localStream = null;
  screenStream = null;
};

// Wire up incoming signaling events. Call once when entering a meeting room.
export const registerSignalingListeners = ({ onOffer, onAnswer, onIceCandidate }) => {
  const unsubOffer = listen("webrtc:offer", ({ peerId, offer }) => onOffer?.(peerId, offer));
  const unsubAnswer = listen("webrtc:answer", ({ peerId, answer }) => onAnswer?.(peerId, answer));
  const unsubIce = listen("webrtc:ice-candidate", ({ peerId, candidate }) => onIceCandidate?.(peerId, candidate));

  return () => {
    unsubOffer();
    unsubAnswer();
    unsubIce();
  };
};
