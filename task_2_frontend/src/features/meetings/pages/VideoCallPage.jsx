import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Mic, MicOff, Video, VideoOff, ScreenShare, MessageSquare, Users,
  Hand, Circle, PhoneOff, Maximize, Wifi, WifiOff,
} from "lucide-react";
import Button from "../../../components/ui/Button";
import Avatar from "../../../components/ui/Avatar";
import Badge from "../../../components/ui/Badge";
import ParticipantsList from "../components/ParticipantsList";
import { ROUTES } from "../../../constants/routes";
import * as webrtc from "../../../services/webrtc";
import { useSocketContext } from "../../../contexts/SocketContext";
import { useAuth } from "../../../hooks/useAuth";
import { useMeetingParticipantsQuery } from "../../../hooks/useMeetings";

// Design-only mock roster so the room renders meaningfully before a real
// backend + signaling server is wired up. Replace with live participant data
// coming over the socket connection.
const MOCK_PARTICIPANTS = [
  { id: "1", name: "You", isHost: true, micOn: true, handRaised: false },
  { id: "2", name: "Amara Chen", micOn: true, handRaised: false },
  { id: "3", name: "Diego Ruiz", micOn: false, handRaised: true },
];


export default function VideoCallPage() {
  const { meetingId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isConnected } = useSocketContext();
  const { data: participants } = useMeetingParticipantsQuery(meetingId);

  const localVideoRef = useRef(null);
  const [camOn, setCamOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [sharingScreen, setSharingScreen] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [recording, setRecording] = useState(false);
  const [sidebar, setSidebar] = useState(null); // "chat" | "participants" | null
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    let stream;
    (async () => {
      try {
        stream = await webrtc.getLocalStream({ video: true, audio: true });
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
      } catch {
        // camera/mic permission denied — UI still renders, just without local preview
      }
    })();

    return () => webrtc.leaveCall();
  }, []);

  const toggleCam = () => {
    setCamOn((prev) => {
      webrtc.toggleCamera(!prev);
      return !prev;
    });
  };

  const toggleMic = () => {
    setMicOn((prev) => {
      webrtc.toggleMicrophone(!prev);
      return !prev;
    });
  };

  const toggleScreenShare = async () => {
    if (sharingScreen) {
      webrtc.stopScreenShare();
      setSharingScreen(false);
      return;
    }
    try {
      await webrtc.shareScreen();
      setSharingScreen(true);
    } catch {
      // user cancelled the picker
    }
  };

  const handleLeave = () => {
    webrtc.leaveCall();
    navigate(ROUTES.MEETINGS);
  };

  const sendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages((prev) => [...prev, { id: Date.now(), author: "You", text: chatInput, time: "now" }]);
    setChatInput("");
  };

  return (
    <div className="flex h-screen w-full flex-col bg-slate-950 text-white">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium">Meeting {meetingId}</span>
          {recording && (
            <Badge variant="danger" className="flex items-center gap-1">
              <Circle className="h-2 w-2 fill-current" /> Recording
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          {isConnected ? (
            <span className="flex items-center gap-1 text-emerald-400">
              <Wifi className="h-3.5 w-3.5" /> Good connection
            </span>
          ) : (
            <span className="flex items-center gap-1 text-amber-400">
              <WifiOff className="h-3.5 w-3.5" /> Connecting…
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden px-5 pb-3">
        {/* Video grid */}
        <div className="grid flex-1 auto-rows-fr grid-cols-2 gap-3 lg:grid-cols-3">
          <div className="glass-panel relative col-span-2 row-span-2 flex items-center justify-center overflow-hidden lg:col-span-2 lg:row-span-2">
            {camOn ? (
              <video ref={localVideoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
            ) : (
              <Avatar name={user?.fullName || "You"} size="lg" />
            )}
            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-black/40 px-2 py-1 text-xs">
              You {!micOn && <MicOff className="h-3 w-3 text-rose-400" />}
            </div>
          </div>

          {participants?.data?.slice(1).map((p) => (
            <div key={p.id} className="glass-panel relative flex items-center justify-center">
              <Avatar name={p.name} size="lg" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-lg bg-black/40 px-2 py-1 text-xs">
                {p.name} {!p.micOn && <MicOff className="h-3 w-3 text-rose-400" />}
                {p.handRaised && <Hand className="h-3 w-3 text-amber-400" />}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar */}
        {sidebar && (
          <div className="ml-3 flex w-80 flex-col rounded-2xl border border-slate-800 bg-slate-900/70">
            <div className="flex border-b border-slate-800">
              <button
                onClick={() => setSidebar("chat")}
                className={`flex-1 py-3 text-sm font-medium ${sidebar === "chat" ? "text-brand-400 border-b-2 border-brand-400" : "text-slate-400"}`}
              >
                Chat
              </button>
              <button
                onClick={() => setSidebar("participants")}
                className={`flex-1 py-3 text-sm font-medium ${sidebar === "participants" ? "text-brand-400 border-b-2 border-brand-400" : "text-slate-400"}`}
              >
                Participants ({MOCK_PARTICIPANTS.length})
              </button>
            </div>

            {sidebar === "participants" ? (
              <div className="flex-1 overflow-y-auto">
                <ParticipantsList participants={MOCK_PARTICIPANTS} />
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto p-4">
                  {chatMessages.length === 0 ? (
                    <p className="text-center text-sm text-slate-500">No messages yet. Say hello!</p>
                  ) : (
                    chatMessages.map((m) => (
                      <div key={m.id}>
                        <p className="text-xs text-slate-400">
                          {m.author} · {m.time}
                        </p>
                        <p className="text-sm text-slate-100">{m.text}</p>
                      </div>
                    ))
                  )}
                </div>
                <form onSubmit={sendChatMessage} className="flex gap-2 border-t border-slate-800 p-3">
                  <input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Message everyone"
                    className="h-9 flex-1 rounded-lg bg-slate-800 px-3 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                  <Button size="sm" type="submit">
                    Send
                  </Button>
                </form>
              </>
            )}
          </div>
        )}
      </div>

      {/* Control bar */}
      <div className="flex items-center justify-center gap-2 border-t border-slate-800 py-4">
        <Button variant={micOn ? "secondary" : "danger"} size="icon" onClick={toggleMic} aria-label="Toggle microphone">
          {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
        </Button>
        <Button variant={camOn ? "secondary" : "danger"} size="icon" onClick={toggleCam} aria-label="Toggle camera">
          {camOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
        </Button>
        <Button
          variant={sharingScreen ? "primary" : "secondary"}
          size="icon"
          onClick={toggleScreenShare}
          aria-label="Share screen"
        >
          <ScreenShare className="h-5 w-5" />
        </Button>
        <Button
          variant={handRaised ? "primary" : "secondary"}
          size="icon"
          onClick={() => setHandRaised((v) => !v)}
          aria-label="Raise hand"
        >
          <Hand className="h-5 w-5" />
        </Button>
        <Button
          variant={recording ? "danger" : "secondary"}
          size="icon"
          onClick={() => setRecording((v) => !v)}
          aria-label="Record meeting"
        >
          <Circle className="h-5 w-5" />
        </Button>
        <Button
          variant={sidebar === "chat" ? "primary" : "secondary"}
          size="icon"
          onClick={() => setSidebar((s) => (s === "chat" ? null : "chat"))}
          aria-label="Toggle chat"
        >
          <MessageSquare className="h-5 w-5" />
        </Button>
        <Button
          variant={sidebar === "participants" ? "primary" : "secondary"}
          size="icon"
          onClick={() => setSidebar((s) => (s === "participants" ? null : "participants"))}
          aria-label="Toggle participants"
        >
          <Users className="h-5 w-5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={() => document.documentElement.requestFullscreen?.()}
          aria-label="Full screen"
        >
          <Maximize className="h-5 w-5" />
        </Button>
        <Button variant="danger" size="icon" onClick={handleLeave} aria-label="Leave meeting" className="ml-4">
          <PhoneOff className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
