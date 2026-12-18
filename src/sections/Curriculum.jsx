import { useRef, useState } from 'react';
import { PHASES } from '../data/content.js';
import { Glass, SectionHeader } from '../components/ui.jsx';
import { useScroll } from '../hooks/useMotion.js';
import './Curriculum.css';

export default function Curriculum() {
  const road = useRef(null);
  const dots = useRef([]);
  const [fill, setFill] = useState(0);
  const [reached, setReached] = useState([]);

  useScroll(() => {
    const r = road.current?.getBoundingClientRect();
    if (!r) return;
    const vh = window.innerHeight;
    setFill(Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height)));
    setReached(dots.current.map((d) => d && d.getBoundingClientRect().top < vh * 0.6));
  });

  return (
    <section className="band" id="roadmap" aria-labelledby="h-road">
      <div className="wrap">
        <SectionHeader
          center
          id="h-road"
          eyebrow="The 60-day career transformation"
          title={<>60 Days. A Whole New <em>Skillset.</em></>}
          lead="Four phases. Scroll to move through the journey."
        />
        <div className="road" ref={road}>
          <div className="rail"><i style={{ height: `${fill * 100}%` }} /></div>
          {PHASES.map((p, i) => (
            <div className={`ph${reached[i] ? ' on' : ''}`} key={p.t}>
              <Glass className="card"><span className="wk">{p.wk}</span><h3>{p.t}</h3><p>{p.d}</p></Glass>
              <span className="dot" ref={(el) => (dots.current[i] = el)} />
              <div className="side">
                <div className="ph-stage">
                  <div className="ph-mascot">
                    <div className="ph-dots" aria-hidden="true">
                      <span /><span /><span /><span /><span /><span /><span />
                    </div>
                    <img
                      src={`${import.meta.env.BASE_URL}${p.img}`}
                      alt={`${p.t}: ${p.who}`}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
