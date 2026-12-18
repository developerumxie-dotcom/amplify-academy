import { forwardRef, useRef } from 'react';
import { useInView } from '../hooks/useMotion.js';
import { navigate } from '../router.js';

/** Show a short message in the global toast (rendered by Overlays). */
export const toast = (msg) => window.dispatchEvent(new CustomEvent('aa:toast', { detail: msg }));

/** Smooth-scroll helper that switches back to Home if needed and respects reduced motion. */
export const scrollToId = (sel, block = 'start') => {
  const el = document.querySelector(sel);
  if (!el) {
    navigate('home', sel);
    return;
  }
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block });
};

export function Arrow() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export function Check() {
  return <svg viewBox="0 0 24 24" fill="none" strokeWidth="2"><path d="M5 12l5 5 9-10" /></svg>;
}

export function LogoMark({ size }) {
  return (
    <img
      className="logo-mark"
      src={`${import.meta.env.BASE_URL}images/amplify-mark.png`}
      alt=""
      aria-hidden="true"
      style={size ? { width: size, height: size } : undefined}
    />
  );
}

export function Logo() {
  return (
    <a
      className="logo"
      href="#/"
      aria-label="Amplify Academy home"
      onClick={(e) => {
        e.preventDefault();
        navigate('home');
      }}
    >
      <img
        className="logo-img"
        src={`${import.meta.env.BASE_URL}images/amplify-logo.png`}
        alt="Amplify Academy"
      />
    </a>
  );
}

/** Button or link. Props: pri (lime), sm (small), mag (magnetic), href (renders <a>). */
export function Btn({ href, pri, sm, mag, className = '', children, ...rest }) {
  const cls = ['btn', pri && 'pri', sm && 'sm', mag && 'mag', className].filter(Boolean).join(' ');
  return href
    ? <a className={cls} href={href} {...rest}>{children}</a>
    : <button type="button" className={cls} {...rest}>{children}</button>;
}

/** Frosted glass surface (gradient edge + cursor spotlight come from theme/global CSS). */
export const Glass = forwardRef(function Glass({ as: Tag = 'div', className = '', children, ...rest }, ref) {
  return <Tag ref={ref} className={`glass ${className}`} {...rest}>{children}</Tag>;
});

export function Eyebrow({ children }) {
  return <span className="eyebrow">{children}</span>;
}

/** Dashed "To be confirmed" marker for anything not yet final. */
export function Tbc({ children = 'To be confirmed' }) {
  return <span className="tbc">{children}</span>;
}

/** Lime underline that sweeps in when the word scrolls into view. */
export function Sweep({ children }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return <span ref={ref} className={`sw${inView ? ' in' : ''}`}>{children}</span>;
}

/** Section heading: eyebrow + h2 (+ optional lead), split into two columns when `split`. */
export function SectionHeader({ id, eyebrow, title, lead, split, center, style }) {
  if (split) {
    return (
      <div className="shead split">
        <div><Eyebrow>{eyebrow}</Eyebrow><h2 className="h2" id={id} style={{ marginTop: 16 }}>{title}</h2></div>
        {lead && <p className="lead">{lead}</p>}
      </div>
    );
  }
  return (
    <div className="shead" style={center ? { textAlign: 'center', justifyItems: 'center', ...style } : style}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="h2" id={id} style={center ? { maxWidth: '18ch' } : undefined}>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export const List = ({ items }) => <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>;
