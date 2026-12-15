import { PROJECTS } from '../data/content.js';
import { SectionHeader } from '../components/ui.jsx';
import './Showcase.css';

function Track({ hidden = false }) {
  return (
    <div className="sh-track" aria-hidden={hidden || undefined}>
      {PROJECTS.map((p) => (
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
  );
}

export default function Showcase() {
  return (
    <section className="band sh-band" id="showcase" aria-labelledby="h-sh">
      <div className="wrap">
        <SectionHeader
          split
          id="h-sh"
          eyebrow="Amplify Digital Services"
          title={<>250+ Brands. <em>Real Agency Work.</em></>}
          lead={
            <>
              Selected work and creative campaigns delivered for leading retail giants, e-commerce engines, and growing enterprises by{' '}
              <a className="sh-link" href="https://amplifydigitalservices.com" target="_blank" rel="noopener noreferrer">
                amplifydigitalservices.com
              </a>
              .
            </>
          }
        />
      </div>
      <div className="sh-mq" role="region" aria-label="Amplify Digital Services selected work">
        <Track />
        <Track hidden />
      </div>
    </section>
  );
}
