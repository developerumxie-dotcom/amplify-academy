import { useEffect, useRef, useState } from 'react';
import { ASSISTANT_LINKS, SITE } from '../data/content.js';
import { Btn, scrollToId } from './ui.jsx';
import { LeadModal, openLeadModal } from './LeadForm.jsx';
import { hasFinePointer, prefersReducedMotion, useScroll } from '../hooks/useMotion.js';
import './Overlays.css';

export const whatsappUrl = () =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Amplify Academy Team, I would like to know more about the courses.')}`;

/** Fixed layers: background atmosphere, grain, cursor glow, scroll progress, glass spotlight. */
function Background() {
  const glow = useRef(null);
  const bar = useRef(null);

  useScroll(() => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
  });

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const move = (e) => {
      const g = glow.current;
      g.classList.add('on');
      g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      const card = e.target.closest?.('.glass');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    };
    const leave = () => glow.current?.classList.remove('on');
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);

  return (
    <>
      <div className="atmo" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="cglow" ref={glow} aria-hidden="true" />
      <div className="ptop" ref={bar} aria-hidden="true" />
    </>
  );
}

function Assistant() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  return (
    <div className={`asst${open ? ' open' : ''}`}>
      <div className="pnl glass" role="dialog" aria-label="Career assistant">
        <b>Hi, I'm your Amplify guide.</b>
        <p>Where would you like to start?</p>
        <div className="q">
          {ASSISTANT_LINKS.map(([go, label, mode]) => (
            <button key={go} data-go={go} data-mode={mode} onClick={() => {
              setOpen(false);
              if (mode === 'counsel') openLeadModal('counsel');
              else scrollToId(go);
            }}>{label}</button>
          ))}
        </div>
      </div>
      <button className="fab" aria-label="Open career assistant" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 12 L12 9 L5 4 L10 13 L7 15 L13 17 L10 19 L16 19 L20 24 L24 19 L30 19 L27 17 L33 15 L30 13 L35 4 L28 9 Z" fill="none" stroke="#D4FF00" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="20" cy="31" r="2" fill="#D4FF00" />
        </svg>
      </button>
    </div>
  );
}

function DraftNote() {
  const [state, setState] = useState('show'); // show | fading | gone
  useEffect(() => {
    const t1 = setTimeout(() => setState((s) => (s === 'show' ? 'fading' : s)), 12000);
    const t2 = setTimeout(() => setState('gone'), 12700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (state === 'gone') return null;
  return (
    <div className="draftnote glass" style={state === 'fading' ? { transition: 'opacity .6s', opacity: 0 } : undefined}>
      <span>Draft preview. Dashed tags mark placeholders.</span>
      <button aria-label="Hide note" onClick={() => setState('gone')}>✕</button>
    </div>
  );
}

function Toast() {
  const [msg, setMsg] = useState('');
  const [on, setOn] = useState(false);
  useEffect(() => {
    let t;
    const show = (e) => { setMsg(e.detail); setOn(true); clearTimeout(t); t = setTimeout(() => setOn(false), 3800); };
    window.addEventListener('aa:toast', show);
    return () => { window.removeEventListener('aa:toast', show); clearTimeout(t); };
  }, []);
  return <div className={`toast glass${on ? ' on' : ''}`} role="status">{msg}</div>;
}

export default function Overlays() {
  return (
    <>
      <Background />
      <Assistant />
      <div className="mbar glass">
        <Btn pri onClick={() => openLeadModal('apply')}>Apply Now</Btn>
        <Btn href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</Btn>
      </div>
      <LeadModal />
      <DraftNote />
      <Toast />
    </>
  );
}
