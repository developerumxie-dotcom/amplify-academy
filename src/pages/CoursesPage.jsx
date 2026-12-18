import { useState } from 'react';
import { COURSES, TOOLS } from '../data/content.js';
import { Arrow, Btn, Eyebrow, Glass, SectionHeader } from '../components/ui.jsx';
import ToolLogo from '../components/ToolLogos.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import Programs from '../sections/Programs.jsx';
import Curriculum from '../sections/Curriculum.jsx';
import { Certificate } from '../sections/Trust.jsx';
import { navigate } from '../router.js';
import './Pages.css';

const GROUPS = [
  ['all', 'All Courses'],
  ['growth', 'Marketing & Ads'],
  ['creative', 'Content & Video'],
  ['design', 'Design & Web'],
  ['ai', 'AI & Agency'],
];

const GROUP_IDS = {
  growth: ['dm', 'ec'],
  creative: ['cc', 've'],
  design: ['bd', 'wf'],
  ai: ['ai', 'af'],
};

const HIGHLIGHTS = [
  ['Real Agency Briefs', 'Every module ends with practical client-style deliverables you can put straight into your portfolio.'],
  ['AI-First Workflows', 'Learn ChatGPT, Gemini, Claude, and no-code automations woven into real marketing and creative tasks.'],
  ['Mentorship & Feedback', 'Direct guidance from practitioners working on 250+ brands at Amplify Digital Services.'],
];

export default function CoursesPage() {
  const [filter, setFilter] = useState('all');
  const visibleIds = filter === 'all' ? null : new Set(GROUP_IDS[filter]);

  return (
    <>
      <section className="band subhero" aria-labelledby="h-cp">
        <div className="glow" style={{ width: 620, height: 620, right: '-120px', top: 0, background: 'radial-gradient(rgba(212,255,0,.14),transparent 70%)' }} />
        <div className="wrap subhero-grid">
          <div>
            <a className="subback" href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
              Back to Home
            </a>
            <div><Eyebrow>Courses &amp; Career Tracks</Eyebrow></div>
            <h1 id="h-cp">Eight Practical Tracks. <em>Built for Real Work.</em></h1>
            <p className="lead">
              Explore every course, module, tool, and portfolio project in detail. Click any track below to inspect its complete 8-week syllabus step by step.
            </p>
            <div className="subhero-acts">
              <Btn pri mag onClick={() => openLeadModal('apply')}>Apply for Next Batch <Arrow /></Btn>
              <Btn mag onClick={() => openLeadModal('counsel')}>Book Free Counselling</Btn>
            </div>
          </div>

          <div className="substats">
            <Glass className="substat"><strong>{COURSES.length}</strong><span>Career Tracks</span></Glass>
            <Glass className="substat"><strong>32</strong><span>Hands-On Modules</span></Glass>
            <Glass className="substat"><strong>{TOOLS.length}+</strong><span>Industry Tools</span></Glass>
            <Glass className="substat"><strong>24+</strong><span>Portfolio Projects</span></Glass>
          </div>
        </div>
      </section>

      <Programs
        filterIds={visibleIds}
        hideMore
        headerSlot={
          <div className="subfilter" role="tablist" aria-label="Filter courses by category">
            {GROUPS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                className={filter === id ? 'on' : ''}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
        }
      />

      <section className="band" aria-labelledby="h-ctools">
        <div className="wrap">
          <SectionHeader
            split
            id="h-ctools"
            eyebrow="The Digital Arsenal"
            title={<>Tools You Will <em>Actually Use.</em></>}
            lead="Master the creative, analytics, and AI stack used inside modern digital agencies every day."
          />
          <div className="toolgrid">
            {TOOLS.map(([name, logoId, desc]) => (
              <Glass className="toolcard" key={name}>
                <ToolLogo id={logoId} />
                <div>
                  <b>{name}</b>
                  <span>{desc}</span>
                </div>
              </Glass>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-chigh">
        <div className="wrap">
          <SectionHeader
            id="h-chigh"
            eyebrow="How Every Track Works"
            title={<>Practice First. <em>Theory Never Alone.</em></>}
          />
          <div className="subcards">
            {HIGHLIGHTS.map(([t, d], idx) => (
              <Glass className="subcard" key={t}>
                <span className="subcard-ic">0{idx + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </Glass>
            ))}
          </div>
        </div>
      </section>

      <Curriculum />
      <Certificate />

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Glass className="subcta">
            <div>
              <h3>Not sure which course fits you?</h3>
              <p>Talk 1-on-1 with an Amplify Academy counsellor and get a clear track recommendation based on your goals.</p>
            </div>
            <div className="subcta-acts">
              <Btn pri mag onClick={() => openLeadModal('counsel')}>Book Free Counselling <Arrow /></Btn>
              <Btn onClick={() => navigate('admissions')}>View Admissions</Btn>
            </div>
          </Glass>
        </div>
      </section>
    </>
  );
}
