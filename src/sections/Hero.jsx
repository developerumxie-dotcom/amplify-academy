import { useState } from 'react';
import { PILLARS, RIBBON_A, RIBBON_B, TOOLS } from '../data/content.js';
import { Arrow, Btn, Eyebrow, Glass, Sweep } from '../components/ui.jsx';
import HeroScene3D from '../components/HeroScene3D.jsx';
import ToolLogo from '../components/ToolLogos.jsx';
import './Hero.css';

const PILLAR_ICONS = {
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  case: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3" /></>,
  arrow: <path d="M5 19l14-14M19 5h-7M19 5v7" />,
};

function Ribbon() {
  const row = (words, k) => (
    <div className="rt" key={k}>
      {[...words, ...words].map((w, i) => <span key={i}>{w}</span>)}
    </div>
  );
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="rb r1">{row(RIBBON_A, 1)}{row(RIBBON_A, 2)}</div>
      <div className="rb r2">{row(RIBBON_B, 1)}{row(RIBBON_B, 2)}</div>
    </div>
  );
}

function Tools() {
  const [open, setOpen] = useState(null);
  const half = Math.ceil(TOOLS.length / 2);
  const track = (list, hidden) => (
    <div className="tr" aria-hidden={hidden || undefined}>
      {list.map(([n, logoId, d]) => (
        <button key={n} type="button" tabIndex={hidden ? -1 : undefined}
          className={`tool${open === n ? ' on' : ''}`} onClick={() => setOpen(open === n ? null : n)}>
          <ToolLogo id={logoId} />
          <b>{n}</b>
          <span className="tool-desc">{d}</span>
        </button>
      ))}
    </div>
  );
  return (
    <section className="tools" aria-labelledby="h-tools">
      <div className="wrap shead split">
        <div>
          <Eyebrow>The Digital Arsenal</Eyebrow>
          <h2 className="h2" id="h-tools" style={{ marginTop: 16 }}>Master the <Sweep>Tools.</Sweep> Not Just the <em>Theory.</em></h2>
        </div>
        <p className="lead">Hover or tap any tool to see how you will actually use it on client work.</p>
      </div>
      <div className="mq">{track(TOOLS.slice(0, half))}{track(TOOLS.slice(0, half), true)}</div>
      <div className="mq rev" style={{ marginTop: 6 }}>{track(TOOLS.slice(half))}{track(TOOLS.slice(half), true)}</div>
    </section>
  );
}

export default function Hero() {
  return (
    <>
      <section className="band hero" id="home" aria-labelledby="h-hero">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-glow" />
          <div className="hero-beam" />
        </div>

        <div className="wrap hero-grid">
          <div className="hero-header">
            <div className="hero-title-group">
              <Eyebrow>The Career Launchpad</Eyebrow>
              <h1 id="h-hero">
                From Learner to{' '}
                <span className="ir">Industry-Ready.
                  <svg viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 14 C 100 4, 220 4, 396 10" />
                  </svg>
                </span>
              </h1>
            </div>
            <div className="hero-brief-group">
              <p className="sub">Build Skills. Build Brands. <span className="lime">Build Your Future.</span></p>
              <p className="lead">
                Master digital marketing, content creation, video editing, artificial intelligence, sales funnels and agency
                building through practical learning and real-world industry exposure.
              </p>
              <div className="acts">
                <Btn pri mag href="#programs">Start Your Journey <Arrow /></Btn>
                <Btn mag href="#roadmap">Explore Academy</Btn>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <HeroScene3D />
          </div>
        </div>

        <Glass className="wrap pillars">
          {PILLARS.map((p) => (
            <div key={p.t}>
              <i><svg viewBox="0 0 24 24" fill="none" strokeWidth="2">{PILLAR_ICONS[p.icon]}</svg></i>
              <p><b>{p.t}</b><span>{p.d}</span></p>
            </div>
          ))}
        </Glass>
      </section>
      <Ribbon />
      <Tools />
    </>
  );
}
