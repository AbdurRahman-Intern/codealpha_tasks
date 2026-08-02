import { forwardRef } from "react";
import clsx from "clsx";

const Textarea = forwardRef(function Textarea({ label, error, rows = 4, className, id, ...props }, ref) {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        className={clsx(
          "w-full rounded-xl border bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-slate-100",
          "placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400",
          error ? "border-rose-400" : "border-slate-300 dark:border-slate-700",
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
});

export default Textarea;
