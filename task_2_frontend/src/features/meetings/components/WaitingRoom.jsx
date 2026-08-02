import { Check, X } from "lucide-react";
import Avatar from "../../../components/ui/Avatar";
import Button from "../../../components/ui/Button";

export default function WaitingRoom({ waitingParticipants = [], onAdmit, onDeny }) {
  if (!waitingParticipants.length) return null;

  return (
    <div className="border-t border-slate-800 p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
        Waiting room ({waitingParticipants.length})
      </p>
      <div className="space-y-2">
        {waitingParticipants.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-lg bg-slate-800/60 p-2">
            <div className="flex items-center gap-2">
              <Avatar name={p.name} size="sm" />
              <span className="text-sm text-slate-100">{p.name}</span>
            </div>
            <div className="flex gap-1">
              <Button size="icon" variant="secondary" onClick={() => onAdmit?.(p.id)} aria-label="Admit">
                <Check className="h-4 w-4 text-emerald-400" />
              </Button>
              <Button size="icon" variant="secondary" onClick={() => onDeny?.(p.id)} aria-label="Deny">
                <X className="h-4 w-4 text-rose-400" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
