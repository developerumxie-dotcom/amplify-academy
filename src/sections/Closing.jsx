import { useRef } from 'react';
import { FAQS } from '../data/content.js';
import { Btn, Eyebrow, Tbc } from '../components/ui.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import MascotImage from '../components/MascotImage.jsx';
import { prefersReducedMotion } from '../hooks/useMotion.js';
import './Closing.css';

const BIRD = 'M300 250 L150 190 L30 100 L115 222 L60 246 L168 286 L118 318 L232 318 L300 384 L368 318 L482 318 L432 286 L540 246 L485 222 L570 100 L450 190 Z';

function FaqItem({ q, a, tbc, listRef }) {
  const det = useRef(null), ans = useRef(null);
  const toggle = (e) => {
    if (prefersReducedMotion()) return;
    e.preventDefault();
    const d = det.current, el = ans.current;
    if (d.open) {
      el.animate([{ height: `${el.offsetHeight}px`, opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 300, easing: 'ease' })
        .onfinish = () => { d.open = false; };
    } else {
      listRef.current?.querySelectorAll('details[open]').forEach((o) => { if (o !== d) o.open = false; });
      d.open = true;
      el.animate([{ height: '0px', opacity: 0 }, { height: `${el.offsetHeight}px`, opacity: 1 }], { duration: 350, easing: 'ease' });
    }
  };
  return (
    <details ref={det}>
      <summary onClick={toggle}>{q}<i aria-hidden="true" /></summary>
      <div className="ans" ref={ans}>{a}{tbc && <> <Tbc /></>}</div>
    </details>
  );
}

function Faq() {
  const list = useRef(null);
  return (
    <section className="band" id="faq" aria-labelledby="h-fq">
      <div className="wrap faq">
        <div>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="h2" id="h-fq" style={{ marginTop: 16 }}>Frequently Asked <em>Questions.</em></h2>
          <p className="lead" style={{ marginTop: 18 }}>Some answers depend on details still being finalised and are marked to be confirmed.</p>
        </div>
        <div ref={list}>{FAQS.map(([q, a, tbc]) => <FaqItem key={q} q={q} a={a} tbc={tbc} listRef={list} />)}</div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="band final" aria-labelledby="h-fin">
      <div className="bg" aria-hidden="true">
        <svg viewBox="0 0 600 460">
          <path d={BIRD} fill="none" stroke="#D4FF00" strokeOpacity=".35" strokeWidth="1.4" />
          <path d="M150 190 L232 318 M450 190 L368 318 M300 250 L300 384" stroke="#D4FF00" strokeOpacity=".18" />
        </svg>
      </div>
      <div className="wrap">
        <div className="msc">
          <MascotImage src={`${import.meta.env.BASE_URL}images/final-mascot.jpg`} alt="Amplify Academy Mascot welcoming you" />
        </div>
        <h2 id="h-fin">The Future Is Digital.<br /><em>Make It Yours.</em></h2>
        <p>Learn the skills. Create real work. Build your next chapter.</p>
        <div className="acts">
          <Btn pri mag onClick={() => openLeadModal('apply')}>Apply for the Next Batch</Btn>
          <Btn mag onClick={() => openLeadModal('counsel')}>Book Free Career Counselling</Btn>
        </div>
      </div>
    </section>
  );
}

export default function Closing() {
  return <><Faq /><FinalCta /></>;
}
