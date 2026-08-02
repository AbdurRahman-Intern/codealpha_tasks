import { NavLink } from "react-router-dom";
import clsx from "clsx";
import { LayoutDashboard, Video, MessageSquare, PenTool, FolderOpen, Settings, Radio } from "lucide-react";
import { ROUTES } from "../../constants/routes";

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: ROUTES.MEETINGS, label: "Meetings", icon: Video },
  { to: ROUTES.CHAT, label: "Chat", icon: MessageSquare },
  { to: ROUTES.WHITEBOARD, label: "Whiteboard", icon: PenTool },
  { to: ROUTES.FILES, label: "Files", icon: FolderOpen },
  { to: ROUTES.SETTINGS, label: "Settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex h-screen w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-4 py-6 sticky top-0">
      <div className="mb-8 flex items-center gap-2 px-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
          <Radio className="h-5 w-5" />
        </div>
        <span className="text-lg font-bold text-slate-900 dark:text-white">Connectly</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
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

      <div className="rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 p-4 text-white">
        <p className="text-sm font-semibold">Upgrade to Pro</p>
        <p className="mt-1 text-xs text-brand-100">Unlimited meeting length & cloud recording.</p>
      </div>
    </aside>
  );
}
