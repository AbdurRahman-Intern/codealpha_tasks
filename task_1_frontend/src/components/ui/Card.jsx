import React from 'react';
import clsx from 'clsx';

/**
 * Base surface for nearly every block of content in the app (dashboard
 * stat cards, project cards, task cards, form panels). Keeping padding /
 * radius / border / hover behavior here means every "card-like" thing in
 * the product shares the same visual language automatically.
 */
const Card = ({ children, className, hoverable = false, padding = 'md', as: Tag = 'div', ...rest }) => {
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-6',
  };

  return (
    <Tag
      className={clsx(
        'bg-surface-raised border border-surface-border rounded-xl2 shadow-card',
        hoverable && 'transition-all duration-150 hover:border-accent-500/40 hover:shadow-popover cursor-pointer',
        paddings[padding],
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Card;
