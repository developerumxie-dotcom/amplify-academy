import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/content.js';
import { Arrow, Btn, SectionHeader } from '../components/ui.jsx';
import { prefersReducedMotion } from '../hooks/useMotion.js';
import { navigate } from '../router.js';
import './Showcase.css';

function Track({ dup = false, trackRef }) {
  return (
    <div ref={trackRef} className={`sh-track${dup ? ' sh-dup' : ''}`} aria-hidden={dup || undefined}>
      {PROJECTS.map((p) => (
        <article key={p.id} className="sh-card glass">
          <div className="sh-media">
            <img src={`${import.meta.env.BASE_URL}${p.img}`} alt={`${p.t} — ${p.client}`} loading="lazy" />
            <span className="sh-client">{p.client}</span>
          </div>
          <div className="sh-meta">
            <span className="sh-cat">{p.cat}</span>
            <b>{p.t}</b>
            <p>{p.d}</p>
            <div className="sh-tags">
              {p.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Showcase({ hideMore = false }) {
  const scrollerRef = useRef(null);
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const pauseUntilRef = useRef(0);
  const [progress, setProgress] = useState(0);

  const syncProgress = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const isDesktop = window.innerWidth > 720;
    const loopW = trackRef.current?.offsetWidth || 0;
    if (isDesktop && loopW > 0) {
      setProgress(((el.scrollLeft % loopW) + loopW) % loopW / loopW);
    } else {
      const max = Math.max(0, el.scrollWidth - el.clientWidth);
      setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1);
    }
    if (Date.now() < pauseUntilRef.current) {
      posRef.current = el.scrollLeft;
    }
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return undefined;

    let rafId = 0;
    let last = performance.now();

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const loopW = trackRef.current?.offsetWidth || 0;
      if (
        window.innerWidth <= 720 ||
        prefersReducedMotion() ||
        loopW <= 0 ||
        Date.now() < pauseUntilRef.current
      ) {
        return;
      }

      if (Math.abs(el.scrollLeft - Math.round(posRef.current)) > 4) {
        posRef.current = el.scrollLeft;
      }
      posRef.current += 44 * dt;
      if (posRef.current >= loopW) posRef.current -= loopW;
      el.scrollLeft = posRef.current;
    };

    syncProgress();
    rafId = requestAnimationFrame(tick);
    const ro = new ResizeObserver(syncProgress);
    ro.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [syncProgress]);

  const scrollCards = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector('.sh-card');
    const gap = parseFloat(getComputedStyle(trackRef.current || el).columnGap || getComputedStyle(trackRef.current || el).gap) || 16;
    const step = (card ? card.getBoundingClientRect().width : 330) + gap;
    const loopW = trackRef.current?.offsetWidth || 0;

    pauseUntilRef.current = Date.now() + 750;
    if (window.innerWidth > 720 && loopW > 0) {
      if (dir < 0 && el.scrollLeft < step) {
        el.scrollLeft += loopW;
        posRef.current = el.scrollLeft;
      } else if (dir > 0 && el.scrollLeft >= loopW) {
        el.scrollLeft -= loopW;
        posRef.current = el.scrollLeft;
      }
    }

    el.scrollBy({
      left: dir * step,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="band sh-band" id="showcase" aria-labelledby="h-sh">
      <div className="wrap">
        <SectionHeader
          split
          id="h-sh"
          eyebrow="Amplify Digital Services"
          title={<>250+ Brands. <em>Real Agency Work.</em></>}
          lead={
            <>
              Selected work and creative campaigns delivered for leading retail giants, e-commerce engines, and growing enterprises by{' '}
              <a className="sh-link" href="https://amplifydigitalservices.com" target="_blank" rel="noopener noreferrer">
                amplifydigitalservices.com
              </a>
              .
            </>
          }
        />

        <div className="sh-stage">
          <button
            type="button"
            className="sh-btn sh-btn-prev"
            onClick={() => scrollCards(-1)}
            aria-label="Previous project"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
          </button>

          <div
            ref={scrollerRef}
            className="sh-scroller"
            role="region"
            aria-label="Amplify Digital Services selected work"
            tabIndex={0}
            onScroll={syncProgress}
            onWheel={(e) => {
              if (Math.abs(e.deltaX) > 2) {
                pauseUntilRef.current = Date.now() + 900;
                posRef.current = e.currentTarget.scrollLeft;
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollCards(1);
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollCards(-1);
              }
            }}
          >
            <Track trackRef={trackRef} />
            <Track dup />
          </div>

          <button
            type="button"
            className="sh-btn sh-btn-next"
            onClick={() => scrollCards(1)}
            aria-label="Next project"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className="sh-prog" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0.16, progress)})` }} />
        </div>

        {!hideMore && (
          <div className="sec-more">
            <Btn mag href="#/services" onClick={(e) => { e.preventDefault(); navigate('services'); }}>
              Explore Agency Services <Arrow />
            </Btn>
          </div>
        )}
      </div>
    </section>
  );
}
