import { AlertTriangle } from "lucide-react";
import Button from "../components/ui/Button";

export default function ErrorPage({ error, resetError }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-light dark:bg-surface-dark px-6 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 dark:bg-rose-900/30">
        <AlertTriangle className="h-8 w-8 text-rose-500" />
      </div>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Something went wrong</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        {error?.message || "An unexpected error occurred. Please try again."}
      </p>
      <Button className="mt-6" onClick={resetError || (() => window.location.reload())}>
        Try again
      </Button>
    </div>
  );
}
