import { BATCH_FACTS, SITE } from '../data/content.js';
import { Arrow, Btn, Eyebrow, Glass } from '../components/ui.jsx';
import { LeadForm, openLeadModal } from '../components/LeadForm.jsx';
import { navigate } from '../router.js';
import './Admissions.css';

const FACT_ICONS = [
  <><rect x="3" y="5" width="18" height="16" rx="2.5" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  <><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" /></>,
  <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  <><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.3A8.5 8.5 0 1 1 21 11.5z" /></>,
];

export default function Admissions({ hideMore = false }) {
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Amplify Academy Team, I would like to enquire about the next batch.')}`;

  return (
    <section className="band" id="admissions" aria-labelledby="h-ad">
      <div className="glow" style={{ width: 600, height: 600, right: -100, top: 0, background: 'radial-gradient(rgba(212,255,0,.12),transparent 70%)' }} />
      <div className="wrap">
        <div className="adm-head">
          <div>
            <Eyebrow>Admissions &amp; career counselling</Eyebrow>
            <h2 className="h2" id="h-ad" style={{ marginTop: 16 }}>Your Next Move Starts <em>Here.</em></h2>
          </div>
          <div className="adm-acts">
            <Btn mag onClick={() => openLeadModal('counsel')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
              Book counselling
            </Btn>
            <Btn mag href={waHref} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 19z" /></svg>
              WhatsApp enquiry
            </Btn>
          </div>
        </div>

        <div className="adm">
          <dl className="adm-list">
            {BATCH_FACTS.map((f, idx) => (
              <div className="adm-row" key={f.k}>
                <span className="adm-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {FACT_ICONS[idx % FACT_ICONS.length]}
                  </svg>
                </span>
                <div className="adm-txt">
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              </div>
            ))}
          </dl>

          <Glass className="form" id="apply">
            <LeadForm idPrefix="f" />
          </Glass>
        </div>

        {!hideMore && (
          <div className="sec-more">
            <Btn mag href="#/admissions" onClick={(e) => { e.preventDefault(); navigate('admissions'); }}>
              Full Admissions Guide <Arrow />
            </Btn>
          </div>
        )}
      </div>
    </section>
  );
}
