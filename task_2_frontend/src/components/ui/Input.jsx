import { forwardRef } from "react";
import clsx from "clsx";

const Input = forwardRef(function Input({ label, error, hint, leftIcon, className, id, ...props }, ref) {
  const inputId = id || props.name;
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{leftIcon}</span>}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            "h-10 w-full rounded-xl border bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100",
            "placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-400",
            leftIcon && "pl-9",
            error ? "border-rose-400" : "border-slate-300 dark:border-slate-700",
            className
          )}
          {...props}
        />
      </div>
      {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
    </div>
  );
});

export default Input;
