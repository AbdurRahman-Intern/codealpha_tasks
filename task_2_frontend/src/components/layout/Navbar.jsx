import { useState } from "react";
import { Bell, Moon, Sun, Menu, LogOut, User as UserIcon, Settings as SettingsIcon } from "lucide-react";
import { Link } from "react-router-dom";
import Avatar from "../ui/Avatar";
import Dropdown from "../ui/Dropdown";
import { useThemeContext } from "../../contexts/ThemeContext";
import { useAuth } from "../../hooks/useAuth";
import { useLogoutMutation } from "../../hooks/useAuth";
import { useNotificationsQuery, useMarkAllReadMutation } from "../../hooks/useNotifications";
import { ROUTES } from "../../constants/routes";

export default function Navbar({ onMenuClick }) {
  const { theme, toggleTheme } = useThemeContext();
  const { user } = useAuth();
  const logoutMutation = useLogoutMutation();
  const { data: notifications = [] } = useNotificationsQuery();
  const markAllRead = useMarkAllReadMutation();
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter?.((n) => !n.read).length || 0;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur px-4 lg:px-8">
      <button className="lg:hidden text-slate-500" onClick={onMenuClick} aria-label="Open menu">
        <Menu className="h-6 w-6" />
      </button>

      <div className="hidden lg:block" />

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <Dropdown
          align="right"
          trigger={
            <button
              onClick={() => setNotifOpen((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500" />
              )}
            </button>
          }
          items={[
            { label: `Mark all read (${unreadCount})`, onClick: () => markAllRead.mutate() },
            { label: "View all notifications", onClick: () => {} },
          ]}
        />

        <Dropdown
          align="right"
          trigger={<Avatar name={user?.fullName || user?.email} src={user?.avatarUrl} online />}
          items={[
            { label: "Profile", icon: <UserIcon className="h-4 w-4" />, onClick: () => (window.location.href = ROUTES.PROFILE) },
            { label: "Settings", icon: <SettingsIcon className="h-4 w-4" />, onClick: () => (window.location.href = ROUTES.SETTINGS) },
            { label: "Log out", icon: <LogOut className="h-4 w-4" />, danger: true, onClick: () => logoutMutation.mutate() },
          ]}
        />
      </div>
    </header>
  );
}
