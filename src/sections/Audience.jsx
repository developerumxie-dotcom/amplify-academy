import { useState } from 'react';
import { AUDIENCES } from '../data/content.js';
import { Btn, Glass, SectionHeader } from '../components/ui.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import './Audience.css';

export default function Audience() {
  const [i, setI] = useState(0);
  const [name, text, tags, img] = AUDIENCES[i];
  return (
    <section className="band" id="audience" aria-labelledby="h-au"
      style={{ background: 'linear-gradient(180deg,transparent,rgba(21,21,21,.8) 15%,rgba(21,21,21,.8) 85%,transparent)' }}>
      <div className="wrap">
        <SectionHeader id="h-au" eyebrow="Who is this academy for?" title={<>Wherever You Are. Whatever Comes <em>Next.</em></>} />
        <div className="aud">
          <div className="alist" role="tablist" aria-label="Audience">
            {AUDIENCES.map(([n], j) => (
              <button key={n} className={`ab${i === j ? ' on' : ''}`} role="tab" aria-selected={i === j} onClick={() => setI(j)}>
                {n}<span>→</span>
              </button>
            ))}
          </div>
          <Glass className="apanel" role="tabpanel" aria-live="polite">
            <div className={`scene${img ? ' has-photo' : ''} fade`} key={`s${i}`}>
              {img ? (
                <img src={`${import.meta.env.BASE_URL}${img}`} alt={name} />
              ) : (
                <>Lifestyle photo slot<br />{name.toLowerCase()}</>
              )}
            </div>
            <h3 className="fade" key={`h${i}`}>{name}</h3>
            <p className="fade" key={`p${i}`}>{text}</p>
            <div className="tags">{tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
            <div className="go"><Btn pri sm onClick={() => openLeadModal('counsel')}>Talk to a counsellor</Btn></div>
          </Glass>
        </div>
      </div>
    </section>
  );
}
