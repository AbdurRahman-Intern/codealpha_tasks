import React from 'react';
import clsx from 'clsx';

const Textarea = React.forwardRef(
  ({ label, error, hint, rows = 4, className, id, required, ...rest }, ref) => {
    const areaId = id || rest.name;
    return (
      <div className="w-full">
        {label && (
          <label htmlFor={areaId} className="block text-sm font-medium text-ink mb-1.5">
            {label}
            {required && <span className="text-priority-urgent ml-0.5">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={areaId}
          rows={rows}
          className={clsx(
            'w-full bg-surface-raised border rounded-lg text-sm text-ink placeholder:text-ink-faint',
            'px-3 py-2.5 transition-colors duration-150 outline-none resize-none',
            error
              ? 'border-priority-urgent focus:border-priority-urgent'
              : 'border-surface-border focus:border-accent-500',
            className
          )}
          aria-invalid={Boolean(error)}
          {...rest}
        />
        {error && <p className="mt-1.5 text-xs text-priority-urgent">{error}</p>}
        {!error && hint && <p className="mt-1.5 text-xs text-ink-faint">{hint}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
export default Textarea;
