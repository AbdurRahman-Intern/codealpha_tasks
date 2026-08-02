import clsx from "clsx";
import Avatar from "../../../components/ui/Avatar";
import Badge from "../../../components/ui/Badge";
import SearchBox from "../../../components/ui/SearchBox";
import EmptyState from "../../../components/ui/EmptyState";
import { MessageSquare } from "lucide-react";

export default function ConversationList({
  conversations = [],
  activeId,
  onSelect,
  search,
  onSearchChange,
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-slate-100 dark:border-slate-800 p-4">
        <SearchBox value={search} onChange={onSearchChange} placeholder="Search conversations..." />
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="p-4">
            <EmptyState icon={MessageSquare} title="No conversations" description="Start a new chat with a teammate." />
          </div>
        ) : (
          conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => onSelect(c.id)}
              className={clsx(
                "flex w-full items-center gap-3 border-b border-slate-100 dark:border-slate-800 px-4 py-3 text-left transition-colors",
                activeId === c.id ? "bg-brand-50 dark:bg-brand-900/20" : "hover:bg-slate-50 dark:hover:bg-slate-800/60"
              )}
            >
              <Avatar name={c.name} src={c.avatarUrl} online={c.online} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{c.name}</p>
                  <span className="text-xs text-slate-400">{c.lastMessageTime}</span>
                </div>
                <p className="truncate text-xs text-slate-500">{c.lastMessage}</p>
              </div>
              {c.unreadCount > 0 && <Badge variant="brand">{c.unreadCount}</Badge>}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
