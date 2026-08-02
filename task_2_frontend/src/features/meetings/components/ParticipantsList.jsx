import { Mic, MicOff, Hand, Crown } from "lucide-react";
import Avatar from "../../../components/ui/Avatar";
import Badge from "../../../components/ui/Badge";

export default function ParticipantsList({ participants = [] }) {
  if (!participants?.data?.length) {
    return <p className="p-4 text-sm text-slate-400">No one else has joined yet.</p>;
  }

  return (
    <ul className="divide-y divide-slate-800">
      {participants?.data?.map((p) => (
        <li key={p.id} className="flex items-center gap-3 px-4 py-3">
          <Avatar name={p.name} src={p.avatarUrl} size="sm" online />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-100">{p.name}</p>
            {p.isHost && (
              <span className="flex items-center gap-1 text-xs text-amber-400">
                <Crown className="h-3 w-3" /> Host
              </span>
            )}
          </div>
          {p.handRaised && <Hand className="h-4 w-4 text-amber-400" />}
          {p.micOn ? (
            <Mic className="h-4 w-4 text-slate-400" />
          ) : (
            <MicOff className="h-4 w-4 text-rose-400" />
          )}
        </li>
      ))}
    </ul>
  );
}
