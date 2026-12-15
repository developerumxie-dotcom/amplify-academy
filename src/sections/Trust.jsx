import { useRef } from 'react';
import { CERT_POINTS } from '../data/content.js';
import { Check, Eyebrow, Glass, LogoMark, SectionHeader, Tbc } from '../components/ui.jsx';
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
            <div className="sheen" />
            <div className="top">
              <b><LogoMark />AMPLIFY ACADEMY</b>
              <span className="mut" style={{ fontSize: 'clamp(9px,1vw,12px)' }}>Sample</span>
            </div>
            <div className="ttl">
              <small>Certificate of completion</small>
              <h3>The Career Launchpad</h3>
              <p>This certifies that</p>
              <span className="nm">Student Name</span>
              <p>has completed the program's practical projects and portfolio requirements.</p>
            </div>
            <div className="bot">
              <span>Credential ID<br /><b style={{ color: '#fff' }}>AA-0000-SAMPLE</b></span>
              <div className="seal">AMPLIFY</div>
              <span style={{ textAlign: 'right' }}>Issued by<br /><b style={{ color: '#fff' }}>Amplify Academy</b></span>
            </div>
          </div>
        </div>
        <div>
          <Eyebrow>Professional certification</Eyebrow>
          <h2 className="h2" id="h-ce" style={{ marginTop: 16 }}>Earn the Skills. Earn the <em>Recognition.</em></h2>
          <ul className="clist">
            {CERT_POINTS.map(([t, tag]) => <li key={t}><Check />{t}{tag && <> <Tbc>{tag}</Tbc></>}</li>)}
          </ul>
          <p className="mut" style={{ fontSize: 13, marginTop: 16 }}>An academy certificate from Amplify Academy. No government accreditation or external recognition is claimed.</p>
        </div>
      </div>
    </section>
  );
}
