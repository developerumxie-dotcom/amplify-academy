import { useState } from 'react';
import { PROJECTS, SITE } from '../data/content.js';
import { Arrow, Btn, Eyebrow, Glass, SectionHeader } from '../components/ui.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import { navigate } from '../router.js';
import '../sections/Showcase.css';
import './Pages.css';

const SERVICE_PILLARS = [
  {
    title: 'Performance Ads & Growth',
    desc: 'Full-funnel paid acquisition engineered for measurable leads, sales, and ROAS.',
    points: ['Meta & Instagram ad systems', 'Google Search & YouTube campaigns', 'Conversion tracking & GA4 dashboards'],
  },
  {
    title: 'Brand Identity & Creative',
    desc: 'Distinctive visual identities, packaging, and campaign collateral that make brands unmistakable.',
    points: ['Logo systems & brand books', 'Retail & out-of-home print collateral', 'Social & ad creative design kits'],
  },
  {
    title: 'Video Production & Reels',
    desc: 'High-retention short-form reels, commercial films, and motion graphics built to capture attention.',
    points: ['Reels & YouTube storytelling', 'Commercial brand shoots & edits', 'Kinetic typography & motion packs'],
  },
  {
    title: 'Websites & Sales Funnels',
    desc: 'Fast, conversion-focused landing pages, brand websites, and lead-capture portals.',
    points: ['UI/UX in Figma & responsive web', 'Lead magnets & booking flows', 'Local & technical SEO foundations'],
  },
  {
    title: 'E-Commerce Brand Scaling',
    desc: 'End-to-end storefront optimization, product creatives, and retention campaigns for D2C brands.',
    points: ['High-converting product pages', 'Catalog & shopping ads', 'Retention & repeat-purchase flows'],
  },
  {
    title: 'AI Workflows & CRM Automation',
    desc: 'Automated lead routing, follow-up pipelines, and AI-assisted content operations.',
    points: ['CRM pipeline setup & alerts', 'WhatsApp & email follow-up flows', 'Custom AI content & ops systems'],
  },
];

const PROCESS = [
  ['01', 'Audit & Positioning', 'We study your market, funnel leaks, competitors, and growth targets before spending a rupee.'],
  ['02', 'Strategy & Creative Plan', 'Clear channel mix, creative angles, and production calendar mapped to revenue goals.'],
  ['03', 'Production & Launch', 'Designs, videos, landing pages, and ad campaigns shipped by specialists under one roof.'],
  ['04', 'Optimise & Scale', 'Weekly testing, transparent ROI reporting, and scaling winning creatives and audiences.'],
];

export default function ServicesPage() {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...PROJECTS.map((p) => p.cat.split('&')[0].trim())];
  const uniqueCats = Array.from(new Set(cats));
  const filtered = cat === 'All' ? PROJECTS : PROJECTS.filter((p) => p.cat.startsWith(cat));

  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Amplify Digital Services, I would like to discuss a project or agency partnership.')}`;

  return (
    <>
      <section className="band subhero" aria-labelledby="h-sp">
        <div className="glow" style={{ width: 620, height: 620, right: '-100px', top: 0, background: 'radial-gradient(rgba(212,255,0,.14),transparent 70%)' }} />
        <div className="wrap subhero-grid">
          <div>
            <a className="subback" href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
              Back to Home
            </a>
            <div><Eyebrow>Amplify Digital Services</Eyebrow></div>
            <h1 id="h-sp">250+ Brands. <em>Real Agency Execution.</em></h1>
            <p className="lead">
              The parent creative &amp; performance agency powering Amplify Academy—delivering paid media, branding, video, web platforms, and AI automation for retail giants and fast-growing businesses.
            </p>
            <div className="subhero-acts">
              <Btn pri mag href={SITE.website} target="_blank" rel="noopener noreferrer">
                Visit amplifydigitalservices.com <Arrow />
              </Btn>
              <Btn mag href={waHref} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</Btn>
            </div>
          </div>

          <div className="substats">
            <Glass className="substat"><strong>250+</strong><span>Brands Served</span></Glass>
            <Glass className="substat"><strong>6</strong><span>Service Verticals</span></Glass>
            <Glass className="substat"><strong>Full-Stack</strong><span>Creative + Ads + Tech</span></Glass>
            <Glass className="substat"><strong>Live</strong><span>Academy Exposure</span></Glass>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-spil">
        <div className="wrap">
          <SectionHeader
            split
            id="h-spil"
            eyebrow="What We Deliver"
            title={<>Six Agency <em>Capabilities.</em></>}
            lead="Everything required to launch, position, and scale a modern brand under one roof."
          />
          <div className="subcards">
            {SERVICE_PILLARS.map((s, idx) => (
              <Glass className="subcard" key={s.title}>
                <span className="subcard-ic">0{idx + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <ul>{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </Glass>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-swork">
        <div className="wrap">
          <SectionHeader
            split
            id="h-swork"
            eyebrow="Selected Case Studies"
            title={<>Work Shipped for <em>Real Brands.</em></>}
            lead="Filter by vertical to inspect campaigns across retail, e-commerce, B2B tech, and hospitality."
          />

          <div className="subfilter" role="tablist" aria-label="Filter client work">
            {uniqueCats.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={cat === c}
                className={cat === c ? 'on' : ''}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="srv-work">
            {filtered.map((p) => (
              <article key={p.id} className="sh-card glass">
                <div className="sh-media">
                  <img src={`${import.meta.env.BASE_URL}${p.img}`} alt={`${p.t} — ${p.client}`} loading="lazy" />
                  <span className="sh-client">{p.client}</span>
                </div>
                <div className="sh-meta">
                  <span className="sh-cat">{p.cat}</span>
                  <b>{p.t}</b>
                  <p>{p.d}</p>
                  <div className="sh-tags">
                    {p.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="h-sproc">
        <div className="wrap">
          <SectionHeader
            id="h-sproc"
            eyebrow="How We Work"
            title={<>From Brief to <em>Measurable Scale.</em></>}
          />
          <div className="subcards cols-4">
            {PROCESS.map(([num, title, desc]) => (
              <Glass className="subcard" key={num}>
                <span className="subcard-ic">{num}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Glass>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Glass className="subcta">
            <div>
              <h3>Want to learn inside this exact agency workflow?</h3>
              <p>Amplify Academy students train on real briefs, tools, and systems built by Amplify Digital Services.</p>
            </div>
            <div className="subcta-acts">
              <Btn pri mag onClick={() => navigate('courses')}>Explore Courses <Arrow /></Btn>
              <Btn onClick={() => openLeadModal('counsel')}>Book Counselling</Btn>
            </div>
          </Glass>
        </div>
      </section>
    </>
  );
}
