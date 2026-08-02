import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

// Route -> page title map for the Navbar. Kept simple (prefix match) so new
// nested routes under /projects or /tasks automatically get a sensible title
// without every page needing to set it manually.
const getTitle = (pathname) => {
  if (pathname === '/') return 'Dashboard';
  if (pathname.startsWith('/projects')) return 'Projects';
  if (pathname.startsWith('/tasks')) return 'My Tasks';
  if (pathname.startsWith('/profile')) return 'Profile';
  return '';
};

/**
 * Shell for every authenticated page: Sidebar + Navbar + routed content.
 * This is the single place that owns the mobile sidebar open/close state,
 * so any page can trigger it via the Navbar's menu button without prop
 * drilling through the route tree.
 */
const DashboardLayout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onMenuClick={() => setSidebarOpen(true)} title={getTitle(location.pathname)} />
        <main className="flex-1 overflow-y-auto scrollbar-thin p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
