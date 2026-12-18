import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Overlays from './components/Overlays.jsx';
import AmplifyAI from './features/amplify-ai/AmplifyAI.jsx';
import Hero from './sections/Hero.jsx';
import Programs from './sections/Programs.jsx';
import Curriculum from './sections/Curriculum.jsx';
import Challenge from './sections/Challenge.jsx';
import Showcase from './sections/Showcase.jsx';
import { Certificate } from './sections/Trust.jsx';
import Audience from './sections/Audience.jsx';
import Admissions from './sections/Admissions.jsx';
import ReferEarn from './sections/ReferEarn.jsx';
import Closing from './sections/Closing.jsx';
import CoursesPage from './pages/CoursesPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import AdmissionsPage from './pages/AdmissionsPage.jsx';
import ReferEarnPage from './pages/ReferEarnPage.jsx';
import { prefersReducedMotion, useMagnetic } from './hooks/useMotion.js';
import { navigate, useRoute } from './router.js';

const PAGE_ORDER = ['home', 'courses', 'services', 'admissions', 'refer'];
const SWIPE_BLOCK_SEL = '.cgrid-swipe, .sh-scroller, .ctype, .hero-stage-3d, input, textarea, select, .modal';

function PageContent({ page }) {
  if (page === 'courses') return <CoursesPage />;
  if (page === 'services') return <ServicesPage />;
  if (page === 'admissions') return <AdmissionsPage />;
  if (page === 'refer') return <ReferEarnPage />;
  return (
    <>
      <Hero />
      <Programs />
      <Curriculum />
      <Challenge />
      <Showcase />
      <Certificate />
      <Audience />
      <Admissions />
      <ReferEarn />
      <Closing />
    </>
  );
}

export default function App() {
  useMagnetic();
  const page = useRoute();
  const prevPageRef = useRef(page);
  const scrollMapRef = useRef({});
  const timerRef = useRef(0);
  const [transition, setTransition] = useState(null);
  const [swipeOffset, setSwipeOffset] = useState(0);

  useLayoutEffect(() => {
    const prev = prevPageRef.current;
    if (prev === page) return undefined;
    prevPageRef.current = page;

    const oldScroll = window.scrollY || 0;
    scrollMapRef.current[prev] = oldScroll;
    const nextScroll = scrollMapRef.current[page] || 0;

    const prevIdx = PAGE_ORDER.indexOf(prev);
    const nextIdx = PAGE_ORDER.indexOf(page);
    const dir = nextIdx >= prevIdx ? 1 : -1;

    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, nextScroll);
    requestAnimationFrame(() => {
      html.style.scrollBehavior = '';
    });

    setSwipeOffset(0);

    if (prefersReducedMotion()) {
      setTransition(null);
      return undefined;
    }

    clearTimeout(timerRef.current);
    setTransition({ prev, scrollY: oldScroll, dir });
    timerRef.current = setTimeout(() => setTransition(null), 340);

    return () => clearTimeout(timerRef.current);
  }, [page]);

  // Horizontal touch swipe anywhere on page body (outside carousels/3D stage) to switch pages
  useEffect(() => {
    let gesture = null;

    const onStart = (e) => {
      if (e.touches.length !== 1) { gesture = null; return; }
      if (e.target.closest?.(SWIPE_BLOCK_SEL)) { gesture = null; return; }
      const t = e.touches[0];
      gesture = { x0: t.clientX, y0: t.clientY, dx: 0, t0: Date.now(), axis: null };
    };

    const onMove = (e) => {
      if (!gesture || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - gesture.x0;
      const dy = t.clientY - gesture.y0;
      gesture.dx = dx;

      if (!gesture.axis) {
        if (Math.abs(dx) < 14 && Math.abs(dy) < 14) return;
        gesture.axis = Math.abs(dx) > Math.abs(dy) * 1.35 ? 'x' : 'y';
      }

      if (gesture.axis === 'x') {
        const idx = PAGE_ORDER.indexOf(page);
        const atStart = idx <= 0 && dx > 0;
        const atEnd = idx >= PAGE_ORDER.length - 1 && dx < 0;
        const damp = atStart || atEnd ? 0.12 : 0.35;
        setSwipeOffset(Math.max(-90, Math.min(90, dx * damp)));
      }
    };

    const onEnd = () => {
      if (!gesture) return;
      const { dx, t0, axis } = gesture;
      gesture = null;
      setSwipeOffset(0);

      if (axis !== 'x') return;
      const dt = Date.now() - t0;
      const committed = Math.abs(dx) > 68 || (Math.abs(dx) > 42 && dt < 260);
      if (!committed) return;

      const idx = PAGE_ORDER.indexOf(page);
      if (dx < 0 && idx < PAGE_ORDER.length - 1) {
        navigate(PAGE_ORDER[idx + 1]);
      } else if (dx > 0 && idx > 0) {
        navigate(PAGE_ORDER[idx - 1]);
      }
    };

    window.addEventListener('touchstart', onStart, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onEnd, { passive: true });
    window.addEventListener('touchcancel', onEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onStart);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onEnd);
      window.removeEventListener('touchcancel', onEnd);
    };
  }, [page]);

  const layers = transition
    ? [
        { key: transition.prev, role: 'out', dir: transition.dir, scrollY: transition.scrollY },
        { key: page, role: 'in', dir: transition.dir, scrollY: 0 },
      ]
    : [{ key: page, role: 'idle', dir: 1, scrollY: 0 }];

  return (
    <>
      <Navbar page={page} />
      <main id="top" className="app-stage">
        {layers.map((layer) => {
          if (layer.role === 'out') {
            return (
              <div
                key={layer.key}
                className={`app-layer app-layer-out ${layer.dir > 0 ? 'dir-next' : 'dir-prev'}`}
                aria-hidden="true"
              >
                <div className="app-layer-scroll" style={{ transform: `translateY(-${layer.scrollY}px)` }}>
                  <PageContent page={layer.key} />
                  <Footer />
                </div>
              </div>
            );
          }
          return (
            <div
              key={layer.key}
              className={
                layer.role === 'in'
                  ? `app-layer app-layer-in ${layer.dir > 0 ? 'dir-next' : 'dir-prev'}`
                  : 'app-layer'
              }
              style={layer.role === 'idle' && swipeOffset ? { transform: `translate3d(${swipeOffset}px,0,0)` } : undefined}
            >
              <PageContent page={layer.key} />
              <Footer />
            </div>
          );
        })}
      </main>
      <Overlays page={page} />
      <AmplifyAI />
    </>
  );
}
