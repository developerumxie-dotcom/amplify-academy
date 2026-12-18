import { useEffect, useRef, useState } from 'react';
import { ASSISTANT_LINKS, SITE } from '../data/content.js';
import { scrollToId } from './ui.jsx';
import { LeadModal, openLeadModal } from './LeadForm.jsx';
import { hasFinePointer, prefersReducedMotion, useScroll } from '../hooks/useMotion.js';
import { navigate, ROUTES } from '../router.js';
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

const TAB_ICONS = {
  home: <><path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h5v-6h4v6h5V9.5" /></>,
  courses: <><rect x="3" y="4" width="7" height="7" rx="1.5" /><rect x="14" y="4" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
  services: <><rect x="2.5" y="7" width="19" height="13" rx="2" /><path d="M8 7V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V7" /></>,
  admissions: <><rect x="4" y="3.5" width="16" height="17" rx="2" /><path d="M8 8.5h8M8 12.5h8M8 16.5h5" /></>,
  refer: <><path d="M20 12v8H4v-8" /><rect x="2" y="7" width="20" height="5" rx="1.5" /><path d="M12 20V7M12 7c-1.8 0-3.5-1.2-3.5-2.6S10 2 12 4.5C14 2 15.5 3 15.5 4.4S13.8 7 12 7z" /></>,
};

const TABS = [
  ['home', 'Home'],
  ['courses', 'Courses'],
  ['services', 'Services'],
  ['admissions', 'Admissions'],
  ['refer', 'Refer'],
];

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

export default function Overlays({ page = 'home' }) {
  return (
    <>
      <Background />
      <Assistant />
      <nav className="mbar glass" aria-label="Mobile app navigation">
        {TABS.map(([id, label]) => (
          <a
            key={id}
            href={ROUTES[id]}
            className={`mbar-tab${page === id ? ' on' : ''}`}
            aria-current={page === id ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              navigate(id);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {TAB_ICONS[id]}
            </svg>
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <LeadModal />
      <Toast />
    </>
  );
}
