import { FAQS, SITE } from '../data/content.js';
import { Arrow, Btn, Eyebrow, Glass, SectionHeader } from '../components/ui.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import Admissions from '../sections/Admissions.jsx';
import Audience from '../sections/Audience.jsx';
import { navigate } from '../router.js';
import './Pages.css';

const STEPS = [
  ['01', 'Apply or Book Counselling', 'Submit the 3-step form below or message us directly on WhatsApp in under a minute.'],
  ['02', 'Free 1-on-1 Track Mapping', 'Speak with a career counsellor to match your goals to the right course track and batch schedule.'],
  ['03', 'Confirm Seat & Start Building', 'Complete enrolment, access your onboarding kit, and start Day 1 of the 60-day transformation.'],
];

export default function AdmissionsPage() {
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Amplify Academy Team, I would like to enquire about admissions and the next batch.')}`;

  return (
    <>
      <section className="band subhero" aria-labelledby="h-ap">
        <div className="glow" style={{ width: 620, height: 620, right: '-100px', top: 0, background: 'radial-gradient(rgba(212,255,0,.14),transparent 70%)' }} />
        <div className="wrap subhero-grid">
          <div>
            <a className="subback" href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
              Back to Home
            </a>
            <div><Eyebrow>Admissions &amp; Career Counselling</Eyebrow></div>
            <h1 id="h-ap">Start Your Next Chapter. <em>Simple &amp; Guided.</em></h1>
            <p className="lead">
              Whether you are a student, graduate, creator, working professional, or founder—we help you pick the right track before you commit.
            </p>
            <div className="subhero-acts">
              <Btn pri mag onClick={() => openLeadModal('apply')}>Apply Now <Arrow /></Btn>
              <Btn mag href={waHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</Btn>
            </div>
          </div>

          <div className="substats">
            <Glass className="substat"><strong>60 Days</strong><span>Program Format</span></Glass>
            <Glass className="substat"><strong>1-on-1</strong><span>Free Counselling</span></Glass>
            <Glass className="substat"><strong>Online</strong><span>Learn Anywhere</span></Glass>
            <Glass className="substat"><strong>Zero</strong><span>Prior Experience Needed</span></Glass>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-asteps">
        <div className="wrap">
          <SectionHeader
            id="h-asteps"
            eyebrow="How Admissions Work"
            title={<>Three Simple Steps to <em>Join.</em></>}
          />
          <div className="subcards">
            {STEPS.map(([num, title, desc]) => (
              <Glass className="subcard" key={num}>
                <span className="subcard-ic">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Glass>
            ))}
          </div>
        </div>
      </section>

      <Admissions hideMore />
      <Audience />

      <section className="band" aria-labelledby="h-afaq">
        <div className="wrap">
          <SectionHeader
            id="h-afaq"
            eyebrow="Admissions Answers"
            title={<>Common <em>Questions.</em></>}
          />
          <div className="subcards">
            {FAQS.slice(0, 6).map(([q, a]) => (
              <Glass className="subcard" key={q}>
                <h3>{q}</h3>
                <p>{a}</p>
              </Glass>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
