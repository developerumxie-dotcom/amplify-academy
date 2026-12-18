import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Modal.css';

/** Glass dialog. Closes on Escape, backdrop click or the ✕ button, and returns focus. */
export default function Modal({ open, onClose, wide = false, children }) {
  const closeRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const last = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const key = (e) => e.key === 'Escape' && onCloseRef.current();
    window.addEventListener('keydown', key);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', key);
      last?.focus?.();
    };
  }, [open]);

  // Portal to <body> so the dialog sits above every section's stacking context.
  return createPortal(
    <div className={`modal${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-labelledby="mt"
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`box glass${wide ? ' wide' : ''}`}>
        <div className="modal-bar">
          <button className="x" ref={closeRef} onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">{open && children}</div>
      </div>
    </div>,
    document.body
  );
}
