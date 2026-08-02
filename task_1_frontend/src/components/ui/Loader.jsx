import React from 'react';
import { Loader2 } from 'lucide-react';
import clsx from 'clsx';

/**
 * Standard loading indicator. `fullScreen` centers it in the viewport for
 * route-level suspense states; otherwise it's inline for buttons/sections.
 */
const Loader = ({ size = 'md', fullScreen = false, label }) => {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-9 h-9' };

  const content = (
    <div className="flex flex-col items-center gap-2 text-ink-muted">
      <Loader2 className={clsx(sizes[size], 'animate-spin text-accent-500')} />
      {label && <p className="text-xs">{label}</p>}
    </div>
  );

  if (fullScreen) {
    return <div className="min-h-[60vh] flex items-center justify-center">{content}</div>;
  }
  return content;
};

export default Loader;
