import React from 'react';
import { Outlet } from 'react-router-dom';
import { Zap } from 'lucide-react';

/**
 * Shell for unauthenticated pages (login/register). Centered card over a
 * subtle branded backdrop — deliberately simple since its only job is to
 * get the user signed in as fast as possible.
 */
const AuthLayout = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-4 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />

      <div className="w-full max-w-sm relative">
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-lg bg-accent-500 flex items-center justify-center">
            <Zap className="w-4.5 h-4.5 text-white" fill="white" />
          </div>
          <span className="font-display font-bold text-xl text-ink tracking-tight">Flowspace</span>
        </div>
        <div className="bg-surface-raised border border-surface-border rounded-xl2 shadow-popover p-7">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
