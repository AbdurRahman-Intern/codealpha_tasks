import React from 'react';
import clsx from 'clsx';

const SIZES = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
};

// Deterministic accent color per user so the same person always gets the
// same avatar color across the app (helps quick visual recognition in
// member lists / assignee pickers).
const PALETTE = ['#5B5FEF', '#2DD4BF', '#F59E0B', '#F43F5E', '#5B9EF5', '#A855F7'];
const colorForName = (name = '') => {
  const sum = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return PALETTE[sum % PALETTE.length];
};

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || '?';

/**
 * User avatar with graceful fallback to colored initials when no image is
 * set — every member/assignee reference in the app renders through this.
 */
const Avatar = ({ src, name = '', size = 'md', className, ring = false }) => {
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx(
          'rounded-full object-cover shrink-0',
          SIZES[size],
          ring && 'ring-2 ring-surface-elevated',
          className
        )}
      />
    );
  }

  return (
    <div
      title={name}
      style={{ backgroundColor: colorForName(name) }}
      className={clsx(
        'rounded-full flex items-center justify-center font-semibold text-white shrink-0',
        SIZES[size],
        ring && 'ring-2 ring-surface-elevated',
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
