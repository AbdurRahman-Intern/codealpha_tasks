import { Loader2 } from "lucide-react";
import clsx from "clsx";

export default function Loader({ size = 24, label, fullscreen = false, className }) {
  const content = (
    <div className={clsx("flex flex-col items-center justify-center gap-2 text-slate-400", className)}>
      <Loader2 style={{ width: size, height: size }} className="animate-spin text-brand-500" />
      {label && <p className="text-sm">{label}</p>}
    </div>
  );

  if (fullscreen) {
    return <div className="flex min-h-[60vh] items-center justify-center">{content}</div>;
  }
  return content;
}

export function Skeleton({ className }) {
  return <div className={clsx("skeleton", className)} />;
}
