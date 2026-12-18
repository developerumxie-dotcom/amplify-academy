import { useRef } from 'react';
import { CERT_POINTS } from '../data/content.js';
import { Check, Eyebrow } from '../components/ui.jsx';
import { useTilt } from '../hooks/useMotion.js';
import './Trust.css';

export function Certificate() {
  const area = useRef(null), card = useRef(null);
  useTilt(area, card);
  return (
    <section className="band" id="certificate" aria-labelledby="h-ce">
      <div className="glow" style={{ width: 600, height: 600, left: '10%', top: '10%', background: 'radial-gradient(rgba(212,255,0,.1),transparent 70%)' }} />
      <div className="wrap cert">
        <div className="cwrap" ref={area}>
          <div className="cc" ref={card}>
            <img
              src={`${import.meta.env.BASE_URL}images/certificate.webp`}
              alt="Official Amplify Academy Certificate of Completion"
              loading="lazy"
            />
            <div className="sheen" aria-hidden="true" />
          </div>
        </div>
        <div>
          <Eyebrow>Professional certification</Eyebrow>
          <h2 className="h2" id="h-ce" style={{ marginTop: 16 }}>Earn the Skills. Earn the <em>Recognition.</em></h2>
          <ul className="clist">
            {CERT_POINTS.map(([t]) => <li key={t}><Check />{t}</li>)}
          </ul>
          <p className="mut" style={{ fontSize: 13, marginTop: 16 }}>An academy certificate from Amplify Academy. No government accreditation or external recognition is claimed.</p>
        </div>
      </div>
    </section>
  );
}
