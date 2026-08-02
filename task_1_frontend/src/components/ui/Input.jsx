import React from 'react';
import clsx from 'clsx';

/**
 * Base text input, designed to work directly with React Hook Form's
 * register() via ref forwarding. Supports left icon, error state, and hint
 * text so every form in the app (login, project, task...) looks identical.
 */
const Input = React.forwardRef(
  ({ label, error, hint, icon: Icon, className, id, required, ...rest }, ref) => {
    const inputId = id || rest.name;
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-ink mb-1.5">
            {label}
            {required && <span className="text-priority-urgent ml-0.5">*</span>}
          </label>
        )}
        <div className="relative">
          {Icon && (
            <Icon className="w-4 h-4 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          )}
          <input
            ref={ref}
            id={inputId}
            className={clsx(
              'w-full bg-surface-raised border rounded-lg text-sm text-ink placeholder:text-ink-faint',
              'py-2.5 transition-colors duration-150 outline-none',
              Icon ? 'pl-9 pr-3' : 'px-3',
              error
                ? 'border-priority-urgent focus:border-priority-urgent'
                : 'border-surface-border focus:border-accent-500',
              className
            )}
            aria-invalid={Boolean(error)}
            {...rest}
          />
        </div>
        {error && <p className="mt-1.5 text-xs text-priority-urgent">{error}</p>}
        {!error && hint && <p className="mt-1.5 text-xs text-ink-faint">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
