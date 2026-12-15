import { BATCH_FACTS, SITE } from '../data/content.js';
import { Btn, Eyebrow, Glass, Tbc } from '../components/ui.jsx';
import { LeadForm, openLeadModal } from '../components/LeadForm.jsx';
import './Admissions.css';

export default function Admissions() {
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Amplify Academy Team, I would like to enquire about the next batch.')}`;

  return (
    <section className="band" id="admissions" aria-labelledby="h-ad">
      <div className="glow" style={{ width: 600, height: 600, right: -100, top: 0, background: 'radial-gradient(rgba(212,255,0,.12),transparent 70%)' }} />
      <div className="wrap adm">
        <div>
          <Eyebrow>Admissions &amp; career counselling</Eyebrow>
          <h2 className="h2" id="h-ad" style={{ marginTop: 16 }}>Your Next Move Starts <em>Here.</em></h2>
          <div className="facts">
            {BATCH_FACTS.map((f) => <div key={f.k}><small>{f.k}</small><b>{f.v}</b>{f.tbc && <Tbc>{f.tbc}</Tbc>}</div>)}
          </div>
          <div className="qacts">
            <Btn pri onClick={() => openLeadModal('apply')}>
              Apply Now
            </Btn>
            <Btn onClick={() => openLeadModal('counsel')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>Book counselling
            </Btn>
            <Btn href={waHref} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 20l1.3-4A8 8 0 1 1 8 19z" /></svg>WhatsApp enquiry
            </Btn>
          </div>
        </div>

        <Glass className="form" id="apply">
          <LeadForm idPrefix="f" />
        </Glass>
      </div>
    </section>
  );
}
