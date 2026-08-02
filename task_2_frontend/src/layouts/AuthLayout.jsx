import { Outlet } from "react-router-dom";
import { Radio } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen">
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 p-12 text-white">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
            <Radio className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold">Connectly</span>
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-tight">
            Meet, chat, and collaborate — all in one place.
          </h2>
          <p className="mt-3 max-w-md text-brand-100">
            HD video calls, live chat, shared whiteboards, and file sharing built for teams that move fast.
          </p>
        </div>
        <p className="text-xs text-brand-200">© {new Date().getFullYear()} Connectly, Inc.</p>
      </div>
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-surface-light dark:bg-surface-dark px-6 py-12">
        <div className="w-full max-w-sm animate-fade-in">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
