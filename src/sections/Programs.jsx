import { useRef, useState } from 'react';
import { COURSES } from '../data/content.js';
import { Arrow, Btn, Eyebrow, SectionHeader } from '../components/ui.jsx';
import Modal from '../components/Modal.jsx';
import CourseVisual from '../components/CourseVisual.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import { navigate } from '../router.js';
import './Programs.css';

const COURSE_ACCENTS = {
  dm: '#38BDF8',
  cc: '#FB7185',
  ve: '#C084FC',
  bd: '#FB923C',
  ai: '#2DD4BF',
  wf: '#60A5FA',
  ec: '#F43F5E',
  af: '#FBBF24',
};

function CourseModal({ course, index, onClose }) {
  const [expanded, setExpanded] = useState([0]);
  const allOpen = expanded.length === course.modules.length;
  const accent = COURSE_ACCENTS[course.id] || 'var(--lime)';

  const toggleMod = (idx) => {
    setExpanded((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const toggleAll = () => {
    setExpanded(allOpen ? [] : course.modules.map((_, idx) => idx));
  };

  return (
    <div className="cmod" style={{ '--c-accent': accent }}>
      <div className="cmod-hero">
        <div className="cmod-head">
          <Eyebrow>Course {String(index + 1).padStart(2, '0')} · {course.tag}</Eyebrow>
          <h3 id="mt">{course.t}</h3>
          <p className="cmod-over">{course.overview}</p>
          <div className="cmod-stats">
            <div><small>Duration</small><b>{course.duration}</b></div>
            <div><small>Structure</small><b>{course.modules.length} Modules</b></div>
            <div><small>Portfolio</small><b>{course.projects.length} Live Projects</b></div>
            <div><small>Level</small><b>{course.level}</b></div>
          </div>
        </div>
        <div className="cmod-art">
          <CourseVisual id={course.id} alt={`${course.t} visual`} />
        </div>
      </div>

      <div className="cmod-syl">
        <div className="cmod-syl-top">
          <div>
            <h4>Course Syllabus — Module by Module</h4>
            <p className="mut">Click any module below to inspect its topics, tools, and hands-on assignment.</p>
          </div>
          <button type="button" className="cmod-all" onClick={toggleAll}>
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="cmod-list">
          {course.modules.map((m, mi) => {
            const isOpen = expanded.includes(mi);
            return (
              <div key={m.t} className={`mstep${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="mstep-btn"
                  aria-expanded={isOpen}
                  onClick={() => toggleMod(mi)}
                >
                  <span className="mstep-num">{String(mi + 1).padStart(2, '0')}</span>
                  <span className="mstep-meta">
                    <small>{m.wk}</small>
                    <b>{m.t}</b>
                    <span>{m.summary}</span>
                  </span>
                  <span className="mstep-ic" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="mstep-body">
                    <div className="mstep-cols">
                      <div>
                        <h5>What you will learn</h5>
                        <ul>
                          {m.topics.map((topic) => <li key={topic}>{topic}</li>)}
                        </ul>
                      </div>
                      <div className="mstep-side">
                        <div className="mstep-task">
                          <h5>Hands-on assignment</h5>
                          <p>{m.task}</p>
                        </div>
                        <div>
                          <h5>Tools in this module</h5>
                          <div className="cmod-chips">
                            {m.tools.map((tool) => <span className="chip" key={tool}>{tool}</span>)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="cmod-outcomes">
        <div>
          <h4>Portfolio projects</h4>
          <ul>{course.projects.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div>
          <h4>Career opportunities</h4>
          <ul>{course.careers.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div>
          <h4>Tools you will master</h4>
          <div className="cmod-chips">
            {course.tools.map((t) => <span className="chip" key={t}>{t}</span>)}
          </div>
        </div>
      </div>

      <div className="cmod-foot">
        <Btn pri mag onClick={() => { onClose(); openLeadModal('apply', course.t); }}>Apply for This Course <Arrow /></Btn>
        <Btn mag onClick={() => { onClose(); openLeadModal('counsel', course.t); }}>Book Free Counselling</Btn>
      </div>
    </div>
  );
}

export default function Programs({ filterIds = null, headerSlot = null, hideMore = false }) {
  const [openIdx, setOpenIdx] = useState(null);
  const [swipePct, setSwipePct] = useState(0);
  const gridRef = useRef(null);
  const visible = filterIds ? COURSES.filter((c) => filterIds.has(c.id)) : COURSES;

  const onGridScroll = () => {
    const el = gridRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    setSwipePct(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0);
  };

  return (
    <section
      className="band"
      id="programs"
      aria-labelledby="h-roles"
      style={{
        paddingTop: 'clamp(48px,6vw,88px)',
        background: 'linear-gradient(180deg,transparent,rgba(21,21,21,.68) 18%,rgba(21,21,21,.68) 82%,transparent)',
      }}
    >
      <div
        className="glow"
        style={{ width: 580, height: 580, right: -140, top: 60, background: 'radial-gradient(rgba(212,255,0,.11),transparent 70%)' }}
      />
      <div className="wrap">
        <SectionHeader
          split
          id="h-roles"
          eyebrow="Courses & Career Tracks"
          title={<>Choose Your Course. <em>Build Your Future.</em></>}
          lead="Eight industry-ready courses combining creative craft, paid media, AI workflows, and agency execution. Click any course to inspect every module step by step."
        />

        {headerSlot}

        <div
          ref={gridRef}
          id="curriculum"
          className={`cgrid${!hideMore ? ' cgrid-swipe' : ''}`}
          role="list"
          aria-label="Available courses"
          onScroll={!hideMore ? onGridScroll : undefined}
        >
          {visible.map((c) => {
            const idx = COURSES.indexOf(c);
            return (
              <button
                key={c.id}
                type="button"
                className="ccard glass"
                style={{ '--c-accent': COURSE_ACCENTS[c.id] || 'var(--lime)' }}
                aria-haspopup="dialog"
                onClick={() => setOpenIdx(idx)}
              >
                <CourseVisual id={c.id} className="ccard-vis" />

                <h3>{c.t}</h3>
                <p>{c.d}</p>

                <div className="ccard-tools">
                  {c.tools.slice(0, 3).map((t) => <span key={t}>{t}</span>)}
                  {c.tools.length > 3 && <span>+{c.tools.length - 3}</span>}
                </div>

                <div className="ccard-foot">
                  <span>Course {String(idx + 1).padStart(2, '0')}</span>
                  <b>View modules <Arrow /></b>
                </div>
              </button>
            );
          })}
        </div>

        {!hideMore && (
          <>
            <div className="cgrid-mhint" aria-hidden="true">
              <span>Swipe courses</span>
              <div className="cgrid-prog"><i style={{ transform: `scaleX(${Math.max(0.14, swipePct)})` }} /></div>
            </div>
            <div className="sec-more">
              <Btn mag href="#/courses" onClick={(e) => { e.preventDefault(); navigate('courses'); }}>
                Explore More Courses <Arrow />
              </Btn>
            </div>
          </>
        )}
      </div>

      <Modal open={openIdx !== null} onClose={() => setOpenIdx(null)} wide>
        {openIdx !== null && (
          <CourseModal
            key={COURSES[openIdx].id}
            course={COURSES[openIdx]}
            index={openIdx}
            onClose={() => setOpenIdx(null)}
          />
        )}
      </Modal>
    </section>
  );
}
