import { useEffect, useRef, useState } from "react";
import { Smile, Paperclip, Send } from "lucide-react";
import clsx from "clsx";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";

const QUICK_EMOJIS = ["😀", "😂", "👍", "🎉", "❤️", "🙌", "🤔", "👀"];

export default function ChatWindow({ conversation, messages = [], onSend, currentUserId, isTyping }) {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  if (!conversation) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-slate-400">
        Select a conversation to start chatting.
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text);
    setText("");
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 px-5 py-3">
        <Avatar name={conversation.name} src={conversation.avatarUrl} online={conversation.online} />
        <div>
          <p className="font-medium text-slate-900 dark:text-white">{conversation.name}</p>
          <p className="text-xs text-slate-500">{conversation.online ? "Active now" : "Offline"}</p>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
        {messages.map((m) => {
          const mine = m.senderId === currentUserId;
          return (
            <div key={m.id} className={clsx("flex", mine ? "justify-end" : "justify-start")}>
              <div
                className={clsx(
                  "max-w-xs rounded-2xl px-4 py-2 text-sm",
                  mine
                    ? "bg-brand-600 text-white rounded-br-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-sm"
                )}
              >
                <p>{m.text}</p>
                <p className={clsx("mt-1 text-[10px]", mine ? "text-brand-100" : "text-slate-400")}>{m.time}</p>
              </div>
            </div>
          );
        })}
        {isTyping && <p className="text-xs italic text-slate-400">{conversation.name} is typing…</p>}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className="relative flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 p-3">
        {showEmoji && (
          <div className="absolute bottom-16 left-3 grid grid-cols-4 gap-1 card p-2">
            {QUICK_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  setText((t) => t + emoji);
                  setShowEmoji(false);
                }}
                className="rounded-lg p-1.5 text-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
        <button type="button" onClick={() => setShowEmoji((v) => !v)} className="text-slate-400 hover:text-slate-600">
          <Smile className="h-5 w-5" />
        </button>
        <button type="button" className="text-slate-400 hover:text-slate-600">
          <Paperclip className="h-5 w-5" />
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="h-10 flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400"
        />
        <Button type="submit" size="icon" aria-label="Send message">
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
