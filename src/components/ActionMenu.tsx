import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { MoreHorizontal } from 'lucide-react';
import './ActionMenu.css';

/** Lot ship 07: secondary actions behind one « ⋯ » button. A disclosure, not an ARIA menu:
 * the items are ordinary buttons reached with Tab. Escape or a click outside closes it and
 * focus returns to the trigger; choosing an item closes it too, with focus on the trigger so a
 * dialog opened by the item gives focus back to it. */
export function ActionMenu({ label, children, className = '' }: { label: string; children: ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { const target = event.target as Node; if (!panel.current?.contains(target) && !trigger.current?.contains(target)) setOpen(false); };
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.stopPropagation(); setOpen(false); trigger.current?.focus(); } };
    const leave = (event: FocusEvent) => { const next = event.relatedTarget as Node | null; if (next && !panel.current?.contains(next) && !trigger.current?.contains(next)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape, true);
    panel.current?.addEventListener('focusout', leave);
    const current = panel.current;
    // Right-aligned with the trigger by default, shifted just enough to stay 8px inside the screen.
    if (current && trigger.current) {
      const box = trigger.current.getBoundingClientRect(), wide = current.offsetWidth;
      const start = Math.min(Math.max(box.right - wide, 8), innerWidth - 8 - wide);
      if (start !== box.right - wide) { current.style.right = 'auto'; current.style.left = Math.round(start - box.left) + 'px'; }
    }
    current?.querySelector<HTMLElement>('button:not([disabled])')?.focus();
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape, true); current?.removeEventListener('focusout', leave); };
  }, [open]);
  return <div className={`action-menu ${className}`.trim()}>
    <button ref={trigger} type="button" className="action-menu-trigger" aria-label={label} title={label} aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(value => !value)}><MoreHorizontal size={18} aria-hidden="true"/></button>
    {open && <div id={id} ref={panel} className="action-menu-panel" onClick={event => { if ((event.target as HTMLElement).closest('button')) { trigger.current?.focus(); setOpen(false); } }}>{children}</div>}
  </div>;
}
