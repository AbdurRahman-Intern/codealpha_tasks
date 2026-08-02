import React from 'react';
import clsx from 'clsx';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:
    'bg-accent-500 text-white hover:bg-accent-600 shadow-card disabled:bg-accent-500/50',
  secondary:
    'bg-surface-elevated text-ink border border-surface-border hover:bg-surface-elevated/70 disabled:opacity-50',
  ghost: 'bg-transparent text-ink-muted hover:bg-surface-elevated hover:text-ink disabled:opacity-50',
  danger: 'bg-priority-urgent text-white hover:bg-priority-urgent/90 disabled:bg-priority-urgent/50',
  outline:
    'bg-transparent border border-surface-border text-ink hover:bg-surface-elevated disabled:opacity-50',
};

const SIZES = {
  sm: 'text-xs px-2.5 py-1.5 gap-1.5',
  md: 'text-sm px-3.5 py-2 gap-2',
  lg: 'text-sm px-5 py-2.5 gap-2',
};

/**
 * Base button used everywhere in the app. Centralizing variants/sizes here
 * keeps buttons visually consistent across every feature without each page
 * re-deriving Tailwind classes.
 */
const Button = React.forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      icon: Icon,
      iconPosition = 'left',
      isLoading = false,
      disabled = false,
      fullWidth = false,
      className,
      type = 'button',
      ...rest
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={clsx(
          'inline-flex items-center justify-center font-medium rounded-lg transition-colors duration-150',
          'disabled:cursor-not-allowed select-none',
          VARIANTS[variant],
          SIZES[size],
          fullWidth && 'w-full',
          className
        )}
        {...rest}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          Icon && iconPosition === 'left' && <Icon className="w-4 h-4" />
        )}
        {children}
        {!isLoading && Icon && iconPosition === 'right' && <Icon className="w-4 h-4" />}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
