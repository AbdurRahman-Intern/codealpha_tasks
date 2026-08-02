import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import clsx from 'clsx';
import { ChevronDown } from 'lucide-react';

/**
 * Generic dropdown/select-menu used for filters, sort orders, row actions,
 * and member-role changes. Renders its panel via a portal positioned under
 * the trigger so it is never clipped by a parent's overflow-hidden (a
 * common problem inside table rows / cards).
 */
const Dropdown = ({ trigger, items = [], align = 'left', width = 'w-48' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);
  const panelRef = useRef(null);

  const openPanel = () => {
    const rect = triggerRef.current.getBoundingClientRect();
    setCoords({
      top: rect.bottom + window.scrollY + 6,
      left: align === 'right' ? rect.right + window.scrollX : rect.left + window.scrollX,
    });
    setIsOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const onClickOutside = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        !triggerRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [isOpen]);

  return (
    <>
      <div
        ref={triggerRef}
        onClick={() => (isOpen ? setIsOpen(false) : openPanel())}
        className="inline-block"
      >
        {trigger}
      </div>
      {isOpen &&
        createPortal(
          <div
            ref={panelRef}
            style={{
              top: coords.top,
              left: align === 'right' ? coords.left : coords.left,
              transform: align === 'right' ? 'translateX(-100%)' : undefined,
            }}
            className={clsx(
              'fixed z-50 bg-surface-elevated border border-surface-border rounded-lg shadow-popover py-1 animate-scale-in',
              width
            )}
          >
            {items.map((item) => (
              <button
                key={item.key || item.label}
                type="button"
                onClick={() => {
                  item.onClick?.();
                  setIsOpen(false);
                }}
                disabled={item.disabled}
                className={clsx(
                  'w-full flex items-center gap-2 px-3 py-2 text-sm text-left transition-colors',
                  item.danger ? 'text-priority-urgent hover:bg-priority-urgent/10' : 'text-ink hover:bg-surface-raised',
                  item.disabled && 'opacity-40 cursor-not-allowed'
                )}
              >
                {item.icon && <item.icon className="w-4 h-4 shrink-0" />}
                {item.label}
              </button>
            ))}
          </div>,
          document.body
        )}
    </>
  );
};

export const DropdownTriggerButton = ({ label, className }) => (
  <button
    type="button"
    className={clsx(
      'inline-flex items-center gap-1.5 text-sm px-3 py-2 rounded-lg border border-surface-border text-ink bg-surface-raised hover:bg-surface-elevated transition-colors',
      className
    )}
  >
    {label}
    <ChevronDown className="w-3.5 h-3.5 text-ink-faint" />
  </button>
);

export default Dropdown;
