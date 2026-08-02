import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, LogOut, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../ui/Avatar';
import Dropdown from '../ui/Dropdown';
import { ROUTES } from '../../constants/routes';

/**
 * Top bar shown on every authenticated page. Houses the mobile menu
 * toggle (drives Sidebar's off-canvas state), page title slot, and the
 * user menu (profile / logout) sourced from AuthContext.
 */
const Navbar = ({ onMenuClick, title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userMenuItems = [
    { key: 'profile', label: 'View profile', icon: User, onClick: () => navigate(ROUTES.PROFILE) },
    { key: 'logout', label: 'Log out', icon: LogOut, onClick: () => logout(), danger: true },
  ];

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between gap-4 px-4 sm:px-6 bg-surface/80 backdrop-blur-md border-b border-surface-border">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-ink-muted hover:text-ink shrink-0"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        {title && (
          <h1 className="text-base sm:text-lg font-display font-semibold text-ink truncate">{title}</h1>
        )}
      </div>

      <Dropdown
        align="right"
        trigger={
          <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-surface-elevated transition-colors">
            <Avatar src={user?.data?.profile_image} name={user?.data?.first_name + " " + user?.data?.last_name || user?.data?.username || 'User'} size="sm" />
            <span className="hidden sm:block text-sm font-medium text-ink max-w-[120px] truncate">
              {user?.data?.full_name || user?.data?.username}
            </span>
            <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-ink-faint" />
          </button>
        }
        items={userMenuItems}
      />
    </header>
  );
};

export default Navbar;
