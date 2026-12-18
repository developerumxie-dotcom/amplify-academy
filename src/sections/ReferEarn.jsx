import { useState } from 'react';
import { REFERRAL_STEPS, SITE } from '../data/content.js';
import { Arrow, Btn, Eyebrow, Glass, toast } from '../components/ui.jsx';
import { openLeadModal } from '../components/LeadForm.jsx';
import { navigate } from '../router.js';
import './ReferEarn.css';

export default function ReferEarn({ hideMore = false }) {
  const [name, setName] = useState('');
  const cleanName = name.trim();

  const shareText = cleanName
    ? `Hey! Check out Amplify Academy (Digital Marketing, Content, Video Editing, AI & Agency Building). Mention my name "${cleanName}" when you apply or book free counselling so we both get referral credits & a welcome bonus! ${SITE.website}`
    : `Hey! Check out Amplify Academy (Digital Marketing, Content, Video Editing, AI & Agency Building). Apply or book free counselling and ask about the Refer & Earn welcome bonus! ${SITE.website}`;

  const waHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      toast('Referral invite copied! Send it to a friend.');
    } catch {
      toast('Share this page with a friend and have them mention your name!');
    }
  };

  return (
    <section className="band ref-band" id="refer" aria-labelledby="h-ref">
      <div
        className="glow"
        style={{
          width: 560,
          height: 560,
          left: '-100px',
          top: '15%',
          background: 'radial-gradient(rgba(212,255,0,.1),transparent 70%)',
        }}
      />
      <div className="wrap ref-grid">
        <div className="ref-info">
          <Eyebrow>Refer &amp; Earn</Eyebrow>
          <h2 className="h2" id="h-ref" style={{ marginTop: 16 }}>
            Invite a Friend. <em>Earn Course Credits.</em>
          </h2>
          <p className="lead" style={{ marginTop: 16 }}>
            Tell a friend about Amplify Academy. When they join a batch, you earn credits toward your course fees and they get a welcome bonus too.
          </p>

          <ol className="ref-steps">
            {REFERRAL_STEPS.map(([num, title, desc]) => (
              <li key={num}>
                <span className="ref-num">{num}</span>
                <div>
                  <b>{title}</b>
                  <p>{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <Glass className="ref-card">
          <div className="ref-card-head">
            <h3>Send an invite in 10 seconds</h3>
            <p>Both you and your friend benefit—no limits on how many friends you invite.</p>
          </div>

          <div className="ref-rewards">
            <div className="ref-rw">
              <small>You earn</small>
              <strong>500 Credits</strong>
              <span>Per friend who joins</span>
            </div>
            <div className="ref-rw">
              <small>Your friend gets</small>
              <strong>Welcome Bonus</strong>
              <span>Applied on admission</span>
            </div>
          </div>

          <div className="ref-input">
            <label htmlFor="ref-your-name">Your name (so we credit you)</label>
            <input
              id="ref-your-name"
              type="text"
              className="inp"
              placeholder="e.g. Aarav Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="ref-acts">
            <Btn pri mag href={waHref} target="_blank" rel="noopener noreferrer">
              Share on WhatsApp <Arrow />
            </Btn>
            <Btn onClick={copyInvite}>Copy Invite</Btn>
            <Btn sm onClick={() => openLeadModal('counsel')}>Ask a Counsellor</Btn>
          </div>
        </Glass>
      </div>

      {!hideMore && (
        <div className="wrap sec-more">
          <Btn mag href="#/refer" onClick={(e) => { e.preventDefault(); navigate('refer'); }}>
            Open Refer &amp; Earn Page <Arrow />
          </Btn>
        </div>
      )}
    </section>
  );
}
