import { useEffect, useRef, useState } from 'react';

const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;
export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)');
export const hasFinePointer = () => mq('(hover:hover) and (pointer:fine)');

/** Runs `fn` on scroll and resize (and once on mount). */
export function useScroll(fn) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    const h = () => ref.current();
    window.addEventListener('scroll', h, { passive: true });
    window.addEventListener('resize', h);
    h();
    return () => {
      window.removeEventListener('scroll', h);
      window.removeEventListener('resize', h);
    };
  }, []);
}

/** True once the element has scrolled into view. */
export function useInView(ref, threshold = 0.6) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

/** Id of the <main> section in the middle of the viewport ('' for sections without an id). */
export function useScrollSpy(dep = '') {
  const [active, setActive] = useState('');
  useEffect(() => {
    setActive('');
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id || ''); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.app-layer:not(.app-layer-out) > section').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [dep]);
  return active;
}

/** Moves children with data-d="<depth>" against the pointer. */
export function useParallax(ref) {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const move = (e) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      ref.current?.querySelectorAll('[data-d]').forEach((l) => {
        const d = +l.dataset.d;
        l.style.transform = `translate(${-x * d}px,${-y * d}px)`;
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [ref]);
}

/** Magnetic pull on every element with the `mag` class. */
export function useMagnetic() {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const move = (e) => {
      const b = e.target.closest?.('.mag');
      document.querySelectorAll('.mag').forEach((m) => { if (m !== b && m.style.transform) m.style.transform = ''; });
      if (!b) return;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);
}

/** 3D tilt + sheen on `cardRef` while the pointer is over `areaRef`. */
export function useTilt(areaRef, cardRef) {
  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const area = areaRef.current, card = cardRef.current;
    if (!area || !card) return;
    const move = (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
      card.style.setProperty('--sx', `${50 + x * 80}%`);
    };
    const leave = () => { card.style.transform = ''; card.style.setProperty('--sx', '60%'); };
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => { area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); };
  }, [areaRef, cardRef]);
}

/** Animated number that eases from its previous value to `value`. */
export function useCountUp(value, duration = 450) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (prefersReducedMotion()) { setShown(value); from.current = value; return; }
    const start = from.current, t0 = performance.now();
    let raf;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / duration), e = 1 - (1 - k) ** 3;
      const v = start + (value - start) * e;
      setShown(v);
      from.current = v;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);
  return shown;
}
