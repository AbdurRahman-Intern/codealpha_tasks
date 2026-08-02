import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, ListChecks, X, Zap } from 'lucide-react';
import clsx from 'clsx';
import { ROUTES } from '../../constants/routes';

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: ROUTES.PROJECTS, label: 'Projects', icon: FolderKanban },
  { to: ROUTES.TASKS, label: 'My Tasks', icon: ListChecks },
];

/**
 * Primary app navigation. Fixed on desktop, an off-canvas drawer on mobile
 * (controlled by `isOpen`/`onClose` from DashboardLayout). Active route
 * highlighting uses NavLink's isActive so it always reflects the real URL.
 */
const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={clsx(
          'fixed top-0 left-0 h-full w-64 bg-surface-raised border-r border-surface-border z-50 flex flex-col',
          'transition-transform duration-200 lg:translate-x-0 lg:static lg:z-auto',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-surface-border shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" fill="white" />
            </div>
            <span className="font-display font-bold text-ink tracking-tight">Flowspace</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-ink-faint hover:text-ink"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent-500/10 text-accent-400'
                    : 'text-ink-muted hover:bg-surface-elevated hover:text-ink'
                )
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-surface-border text-xs text-ink-faint">
          © {new Date().getFullYear()} Flowspace
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
