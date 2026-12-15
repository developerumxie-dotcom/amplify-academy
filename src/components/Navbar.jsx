import { useEffect, useRef, useState } from 'react';
import { NAV } from '../data/content.js';
import { Btn, Logo } from './ui.jsx';
import { openLeadModal } from './LeadForm.jsx';
import { useScroll, useScrollSpy } from '../hooks/useMotion.js';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ind, setInd] = useState({ left: 0, on: false });
  const active = useScrollSpy();
  const linkRefs = useRef({});
  const closeRef = useRef(null);

  useScroll(() => setScrolled(window.scrollY > 30));

  useEffect(() => {
    const l = linkRefs.current[active];
    setInd(l ? { left: l.offsetLeft + l.offsetWidth / 2 - 9, on: true } : (s) => ({ ...s, on: false }));
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    closeRef.current?.focus();
    const key = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? ' sc' : ''}`}>
        <div className="in">
          <Logo />
          <nav className="links" aria-label="Primary">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} ref={(el) => (linkRefs.current[id] = el)} className={active === id ? 'on' : ''}>{label}</a>
            ))}
            <i className="ind" aria-hidden="true" style={{ left: ind.left, opacity: ind.on ? 1 : 0 }} />
          </nav>
          <div className="cta">
            <Btn sm onClick={() => openLeadModal('counsel')}>Book Counselling</Btn>
            <Btn sm pri mag onClick={() => openLeadModal('apply')}>Apply Now</Btn>
          </div>
          <button className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(true)}>
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mnav${open ? ' open' : ''}`} id="mnav" role="dialog" aria-modal="true" aria-label="Menu">
        <button className="x" ref={closeRef} aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
        {NAV.map(([id, label]) => (
          <a key={id} className="l" href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <div className="btns">
          <Btn onClick={() => { setOpen(false); openLeadModal('counsel'); }}>Book Counselling</Btn>
          <Btn pri onClick={() => { setOpen(false); openLeadModal('apply'); }}>Apply Now</Btn>
        </div>
      </div>
    </>
  );
}
