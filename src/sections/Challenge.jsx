import { useEffect, useRef, useState } from 'react';
import { CHALLENGE_TYPES, QUESTIONS } from '../data/content.js';
import { Btn, Eyebrow, Glass } from '../components/ui.jsx';
import './Challenge.css';

const KEYS = ['A', 'B', 'C', 'D'];

function Result({ answers, onRetry }) {
  const [grow, setGrow] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => requestAnimationFrame(() => setGrow(true))); return () => cancelAnimationFrame(r); }, []);
  const total = answers.reduce((a, b) => a + b, 0);
  const pct = Math.round((total / (QUESTIONS.length * 2)) * 100);
  const level = pct >= 80 ? 'Agency-ready instincts' : pct >= 50 ? 'Strong foundations' : 'Curious beginner';
  const top = QUESTIONS.map((q, i) => [q.k, answers[i]]).sort((a, b) => b[1] - a[1])[0][0];
  return (
    <div className="res fade">
      <div className="qtop"><span>Your skill assessment</span><span className="qbadge">{pct}%</span></div>
      <div className="qsteps" aria-hidden="true">
        {QUESTIONS.map((item) => <span key={item.k} className="done" />)}
      </div>
      <h3>{level}</h3>
      <p className="mut" style={{ marginBottom: 16 }}>Your strongest area today is {top.toLowerCase()}. The program is built to grow every bar below.</p>
      {QUESTIONS.map((q, i) => (
        <div className="sk" key={q.k}>
          <span>{q.k}</span>
          <div><i style={{ width: grow ? `${(answers[i] / 2) * 100}%` : 0 }} /></div>
          <span className="mut">{answers[i]}/2</span>
        </div>
      ))}
      <div className="fnav ref-res-acts">
        <Btn sm onClick={onRetry}>Try again</Btn>
        <Btn pri sm href="#programs">Find my career path</Btn>
      </div>
    </div>
  );
}

export default function Challenge() {
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const nextRef = useRef(null);

  useEffect(() => { if (picked !== null) nextRef.current?.focus(); }, [picked]);

  const q = QUESTIONS[qi];
  const best = q ? q.o.findIndex((o) => o[1] === 2) : -1;
  const score = picked !== null ? q.o[picked][1] : null;

  const choose = (i) => { if (picked !== null) return; setPicked(i); setAnswers((a) => { const n = [...a]; n[qi] = q.o[i][1]; return n; }); };
  const next = () => { setPicked(null); setQi(qi + 1); };
  const retry = () => { setQi(0); setAnswers([]); setPicked(null); };

  return (
    <section className="band" id="challenge" aria-labelledby="h-ch">
      <div className="wrap chal">
        <div>
          <Eyebrow>The Amplify Challenge</Eyebrow>
          <h2 className="h2" id="h-ch" style={{ marginTop: 16 }}>Think You Have What It <em>Takes?</em></h2>
          <p className="lead" style={{ marginTop: 18 }}>Five real-world scenarios. Make the call, get instant feedback, and see your skill profile at the end.</p>
          <div className="ctype">
            {CHALLENGE_TYPES.map(([t, d]) => (
              <div key={t} className={q?.k === t ? 'on' : ''}>
                <b>{t}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
        </div>
        <Glass className="qbox" aria-live="polite">
          {qi >= QUESTIONS.length ? <Result answers={answers} onRetry={retry} /> : (
            <>
              <div className="qtop">
                <span>Question {qi + 1} of {QUESTIONS.length}</span>
                <span className="qbadge">{q.k}</span>
              </div>
              <div className="qsteps" aria-hidden="true">
                {QUESTIONS.map((item, idx) => (
                  <span key={item.k} className={idx < qi ? 'done' : idx === qi ? 'cur' : ''} />
                ))}
              </div>
              <h3>{q.q}</h3>
              <div className="opts">
                {q.o.map(([text], i) => {
                  const cls = picked === null ? '' : i === best ? ' best' : i === picked ? ' bad' : ' dim';
                  const mark = picked === null ? KEYS[i] : i === best ? '✓' : i === picked ? '✕' : KEYS[i];
                  return (
                    <button key={text} className={`opt${cls}`} disabled={picked !== null} onClick={() => choose(i)}>
                      <span className="opt-key" aria-hidden="true">{mark}</span>
                      <span className="opt-txt">{text}</span>
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <>
                  <div className="fb fade">
                    <b style={{ fontFamily: 'var(--hd)', color: score === 2 ? 'var(--lime)' : '#fff' }}>
                      {score === 2 ? 'Strong call.' : score === 1 ? 'Close, but there is a better move.' : 'Not quite.'}
                    </b>{' '}{q.f}
                  </div>
                  <div className="fnav">
                    <button ref={nextRef} type="button" className="btn pri sm qnext" onClick={next}>
                      {qi < QUESTIONS.length - 1 ? 'Next question →' : 'See my results →'}
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </Glass>
      </div>
    </section>
  );
}
