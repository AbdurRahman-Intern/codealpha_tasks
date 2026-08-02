import { useEffect, useState } from "react";
import ConversationList from "../components/ConversationList";
import ChatWindow from "../components/ChatWindow";
import { useConversationsQuery, useMessagesQuery, useSendMessageMutation } from "../../../hooks/useChat";
import { useAuth } from "../../../hooks/useAuth";
import { useSocketContext } from "../../../contexts/SocketContext";
import { useDebounce } from "../../../hooks/useDebounce";

export default function ChatPage() {
  const { user } = useAuth();
  const { socket } = useSocketContext();
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const debouncedSearch = useDebounce(search);

  const { data: conversations = [] } = useConversationsQuery();
  const { data: messages = [] } = useMessagesQuery(activeId);
  const sendMessageMutation = useSendMessageMutation(activeId);

  const filteredConversations = conversations.filter((c) =>
    c.name?.toLowerCase().includes(debouncedSearch.toLowerCase())
  );
  const activeConversation = conversations.find((c) => c.id === activeId);

  // Live "typing" indicator and incoming messages over the socket.
  useEffect(() => {
    if (!socket || !activeId) return undefined;

    const handleTyping = ({ conversationId }) => {
      if (conversationId === activeId) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 2000);
      }
    };

    socket.on("chat:typing", handleTyping);
    return () => socket.off("chat:typing", handleTyping);
  }, [socket, activeId]);

  const handleSend = (text) => {
    sendMessageMutation.mutate({ text });
    socket?.emit("chat:message", { conversationId: activeId, text });
  };

  return (
    <div className="card flex h-[calc(100vh-8rem)] overflow-hidden p-0">
      <div className="w-full max-w-xs border-r border-slate-100 dark:border-slate-800">
        <ConversationList
          conversations={filteredConversations}
          activeId={activeId}
          onSelect={setActiveId}
          search={search}
          onSearchChange={setSearch}
        />
      </div>
      <ChatWindow
        conversation={activeConversation}
        messages={messages}
        onSend={handleSend}
        currentUserId={user?.id}
        isTyping={isTyping}
      />
    </div>
  );
}
