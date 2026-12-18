import { Arrow, Btn, Eyebrow, Glass, SectionHeader } from '../components/ui.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import ReferEarn from '../sections/ReferEarn.jsx';
import { navigate } from '../router.js';
import './Pages.css';

const REF_FAQS = [
  ['How do I refer a friend?', 'Type your name in the invite card, then share the message on WhatsApp or copy it. Your friend just mentions your name during counselling or admission.'],
  ['What does my friend get?', 'Your friend receives a Welcome Bonus applied to their batch admission along with a priority 1-on-1 career counselling call.'],
  ['How do my 500 Credits work?', 'Every friend who joins earns you 500 Credits toward your course fees. There is no limit on how many friends you refer.'],
];

export default function ReferEarnPage() {
  return (
    <>
      <section className="band subhero" aria-labelledby="h-rp">
        <div className="glow" style={{ width: 620, height: 620, right: '-100px', top: 0, background: 'radial-gradient(rgba(212,255,0,.14),transparent 70%)' }} />
        <div className="wrap subhero-grid">
          <div>
            <a className="subback" href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
              Back to Home
            </a>
            <div><Eyebrow>Refer &amp; Earn</Eyebrow></div>
            <h1 id="h-rp">Learn With Friends. <em>Save on Your Fees.</em></h1>
            <p className="lead">
              Every friend you bring to Amplify Academy gets a Welcome Bonus—and you earn 500 Credits per enrollment. Simple, transparent, and unlimited.
            </p>
            <div className="subhero-acts">
              <Btn pri mag onClick={() => openLeadModal('counsel')}>Talk to a Counsellor <Arrow /></Btn>
              <Btn onClick={() => navigate('courses')}>Explore Courses</Btn>
            </div>
          </div>

          <div className="substats">
            <Glass className="substat"><strong>500</strong><span>Credits Per Friend</span></Glass>
            <Glass className="substat"><strong>Welcome</strong><span>Bonus for Friends</span></Glass>
            <Glass className="substat"><strong>Unlimited</strong><span>Friends You Can Invite</span></Glass>
            <Glass className="substat"><strong>10 Sec</strong><span>To Share on WhatsApp</span></Glass>
          </div>
        </div>
      </section>

      <ReferEarn hideMore />

      <section className="band" aria-labelledby="h-rfaq">
        <div className="wrap">
          <SectionHeader
            id="h-rfaq"
            eyebrow="Quick Answers"
            title={<>How Credits <em>Work.</em></>}
          />
          <div className="subcards">
            {REF_FAQS.map(([q, a]) => (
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
