import { useEffect, useRef, useState } from 'react';
import { INTERESTS, OCCUPATIONS, SITE } from '../data/content.js';
import { Btn, toast } from './ui.jsx';
import Modal from './Modal.jsx';
import { submitLead } from '../leads.js';

const EMPTY = { name: '', phone: '', email: '', occupation: '', interests: [], consent: false };

/** Open the global Book Counselling / Apply Now pop-up from anywhere on the page. */
export function openLeadModal(mode = 'apply', preselect = '') {
  window.dispatchEvent(new CustomEvent('aa:lead-modal', { detail: { mode, preselect } }));
}

function validate(step, v) {
  const e = {};
  if (step === 0) {
    if (v.name.trim().length < 2) e.name = true;
    if (v.phone.replace(/\D/g, '').length < 10) e.phone = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = true;
  }
  if (step === 1 && !v.occupation) e.occupation = true;
  if (step === 2) {
    if (!v.interests.length) e.interests = true;
    if (!v.consent) e.consent = true;
  }
  return e;
}

function Field({ id, label, error, errText, children }) {
  return (
    <div className={`fld${error ? ' bad' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      <p className="err">{errText}</p>
    </div>
  );
}

/** Shared 3-step application & career counselling form used both inline and inside the pop-up modal. */
export function LeadForm({ initialMode = 'apply', idPrefix = 'f', focusOnMount = false, preselect = '', className = '' }) {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState(initialMode);
  const [v, setV] = useState(() => {
    const matched = INTERESTS.find((item) => preselect && preselect.toLowerCase().includes(item.toLowerCase().split(' ')[0]));
    return matched ? { ...EMPTY, interests: [matched] } : EMPTY;
  });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);
  const formRef = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (focusOnMount) {
      const t = setTimeout(() => document.getElementById(`${idPrefix}-name`)?.focus(), 60);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [focusOnMount, idPrefix]);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    if (step > 0) formRef.current?.querySelector('.st.on input, .st.on select')?.focus();
  }, [step]);

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const toggleInterest = (t) => setV((s) => ({ ...s, interests: s.interests.includes(t) ? s.interests.filter((x) => x !== t) : [...s.interests, t] }));

  const next = async () => {
    const e = validate(step, v);
    setErr(e);
    if (Object.keys(e).length) {
      if (e.consent) toast('Please tick the consent box to continue.');
      requestAnimationFrame(() => formRef.current?.querySelector('.st.on .bad input, .st.on .bad select')?.focus());
      return;
    }
    if (step < 2) return setStep(step + 1);
    await submitLead({ ...v, mode });
    setDone(true);
  };

  const reset = () => { setV(EMPTY); setErr({}); setDone(false); setStep(0); };
  const onEnter = (e) => { if (e.key === 'Enter') { e.preventDefault(); next(); } };

  const waSummary = encodeURIComponent(
    `Hi Amplify Academy Team,\nI just submitted a ${mode === 'counsel' ? 'Free Career Counselling' : 'Batch Application'} request.\nName: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nCurrent status: ${v.occupation}\nInterests: ${v.interests.join(', ')}`
  );
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${waSummary}`;

  return (
    <form className={`leadform ${className}`} ref={formRef} noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
      {!done && (
        <>
          <div className="lf-modes" role="tablist" aria-label="Enquiry type">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'apply'}
              className={mode === 'apply' ? 'on' : ''}
              onClick={() => setMode('apply')}
            >
              Apply Now
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'counsel'}
              className={mode === 'counsel' ? 'on' : ''}
              onClick={() => setMode('counsel')}
            >
              Book Counselling
            </button>
          </div>
          <div className="steps" aria-hidden="true">
            {[0, 1, 2].map((i) => <span key={i} className={i <= step ? 'on' : ''} />)}
          </div>
        </>
      )}

      {!done && (
        <>
          <div className={`st${step === 0 ? ' on' : ''}`}>
            <div>
              <h3 id={idPrefix === 'lm' ? 'mt' : undefined}>
                {mode === 'counsel' ? 'Book free career counselling' : 'Apply for the next batch'}
              </h3>
              <p className="mut" style={{ fontSize: 14 }}>Step 1 of 3, about you</p>
            </div>
            <Field id={`${idPrefix}-name`} label="Full name" error={err.name} errText="Please enter your name.">
              <input className="inp" id={`${idPrefix}-name`} autoComplete="name" value={v.name} onChange={set('name')} onKeyDown={onEnter} required />
            </Field>
            <Field id={`${idPrefix}-phone`} label="Contact number" error={err.phone} errText="Enter a valid phone number, 10 digits or more.">
              <input className="inp" id={`${idPrefix}-phone`} type="tel" inputMode="tel" autoComplete="tel" value={v.phone} onChange={set('phone')} onKeyDown={onEnter} required />
            </Field>
            <Field id={`${idPrefix}-email`} label="Email" error={err.email} errText="Enter a valid email address.">
              <input className="inp" id={`${idPrefix}-email`} type="email" autoComplete="email" value={v.email} onChange={set('email')} onKeyDown={onEnter} required />
            </Field>
          </div>

          <div className={`st${step === 1 ? ' on' : ''}`}>
            <div><h3>Where are you now?</h3><p className="mut" style={{ fontSize: 14 }}>Step 2 of 3, current occupation</p></div>
            <Field id={`${idPrefix}-occ`} label="Current occupation" error={err.occupation} errText="Please choose an option.">
              <select className="sel" id={`${idPrefix}-occ`} value={v.occupation} onChange={set('occupation')} required>
                <option value="">Select one</option>
                {OCCUPATIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Field>
            <div className="fld">
              <label htmlFor={`${idPrefix}-mode`}>I want to</label>
              <select className="sel" id={`${idPrefix}-mode`} value={mode} onChange={(e) => setMode(e.target.value)}>
                <option value="apply">Apply for the next batch</option>
                <option value="counsel">Book free career counselling first</option>
              </select>
            </div>
          </div>

          <div className={`st${step === 2 ? ' on' : ''}`}>
            <div><h3>What do you want to learn?</h3><p className="mut" style={{ fontSize: 14 }}>Step 3 of 3, pick all that interest you</p></div>
            <div className={`fld${err.interests ? ' bad' : ''}`}>
              <div className="ichips">
                {INTERESTS.map((t, i) => (
                  <label key={t}>
                    <input type="checkbox" id={`${idPrefix}-int-${i}`} checked={v.interests.includes(t)} onChange={() => toggleInterest(t)} />
                    <span>{t}</span>
                  </label>
                ))}
              </div>
              <p className="err">Pick at least one interest.</p>
            </div>
            <label className="consent">
              <input type="checkbox" id={`${idPrefix}-ok`} checked={v.consent} onChange={set('consent')} required /> I agree to be contacted by Amplify Academy about my application.
            </label>
          </div>

          <div className="fnav">
            {step > 0 && <Btn onClick={() => setStep(step - 1)}>Back</Btn>}
            <Btn pri style={{ marginLeft: 'auto' }} onClick={next}>
              {step === 2 ? (mode === 'counsel' ? 'Book Counselling' : 'Submit Application') : 'Continue'}
            </Btn>
          </div>
        </>
      )}

      {done && (
        <div className="ok">
          <div className="tick"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="3"><path d="M5 12l5 5 9-10" /></svg></div>
          <h3>{mode === 'counsel' ? 'Counselling request received, ' : 'Application received, '}{v.name.trim().split(' ')[0]}</h3>
          <p className="mut" style={{ marginTop: 8 }}>
            Our admissions team will reach out on your phone or email shortly. You can also send your details directly on WhatsApp now.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 20 }}>
            <Btn pri href={waHref} target="_blank" rel="noopener noreferrer">Send via WhatsApp</Btn>
            <Btn onClick={reset} autoFocus>Start a new application</Btn>
          </div>
        </div>
      )}
    </form>
  );
}

/** Global pop-up modal for Book Counselling & Apply Now triggered from any CTA. */
export function LeadModal() {
  const [state, setState] = useState({ open: false, mode: 'apply', preselect: '', seq: 0 });

  useEffect(() => {
    const onOpen = (e) => {
      const { mode = 'apply', preselect = '' } = e.detail || {};
      setState((s) => ({ open: true, mode, preselect, seq: s.seq + 1 }));
    };
    window.addEventListener('aa:lead-modal', onOpen);
    return () => window.removeEventListener('aa:lead-modal', onOpen);
  }, []);

  return (
    <Modal open={state.open} onClose={() => setState((s) => ({ ...s, open: false }))}>
      {state.open && (
        <LeadForm
          key={state.seq}
          initialMode={state.mode}
          preselect={state.preselect}
          idPrefix="lm"
          focusOnMount
        />
      )}
    </Modal>
  );
}
