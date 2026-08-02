import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { X, LayoutDashboard, Video, MessageSquare, PenTool, FolderOpen, Settings, Radio } from "lucide-react";
import { ROUTES } from "../../constants/routes";

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: ROUTES.MEETINGS, label: "Meetings", icon: Video },
  { to: ROUTES.CHAT, label: "Chat", icon: MessageSquare },
  { to: ROUTES.WHITEBOARD, label: "Whiteboard", icon: PenTool },
  { to: ROUTES.FILES, label: "Files", icon: FolderOpen },
  { to: ROUTES.SETTINGS, label: "Settings", icon: Settings },
];

export default function MobileSidebar({ isOpen, onClose }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden">
      <div className="absolute inset-0 bg-slate-900/50" onClick={onClose} />
      <aside className="absolute left-0 top-0 h-full w-72 bg-white dark:bg-slate-900 p-6 animate-slide-up">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Radio className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-slate-900 dark:text-white">Connectly</span>
          </div>
          <button onClick={onClose} className="text-slate-400">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                  isActive
                    ? "bg-brand-50 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                )
              }
            >
              <Icon className="h-4.5 w-4.5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>,
    document.body
  );
}
