import { SITE } from '../data/content.js';
import { Logo } from './ui.jsx';
import { navigate, ROUTES } from '../router.js';
import './Footer.css';

const COLS = [
  ['Explore', [['courses', 'Courses', true], ['services', 'Services', true], ['admissions', 'Admissions', true], ['refer', 'Refer & Earn', true]]],
  ['Academy', [['#roadmap', '60-Day Roadmap'], ['#certificate', 'Certification'], ['#audience', 'Who It’s For'], ['#faq', 'FAQ']]],
];

const SOCIAL_ICONS = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="M10 9l5 3-5 3z" fill="currentColor" stroke="none" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 11v5M8 8v.01M12 16v-5c0-1.5 1-2.5 2.5-2.5S17 9.5 17 11v5" strokeLinecap="round" />
    </svg>
  ),
};

export default function Footer() {
  const waHref = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hello Amplify Academy Team, I would like to know more about your courses.')}`;

  return (
    <footer>
      <div className="wrap fg">
        <div className="fbrand">
          <Logo />
          <p className="ftag">
            The Career Launchpad for digital marketing, creative skills, artificial intelligence and entrepreneurship.
          </p>
          <p className="fparent">
            A Creative Learning Initiative by{' '}
            <a href={SITE.website} target="_blank" rel="noopener noreferrer">
              {SITE.parent}
            </a>
            .
          </p>
          <div className="fsocials" aria-label="Social media">
            {SITE.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>
                {SOCIAL_ICONS[s.label]}
              </a>
            ))}
          </div>
        </div>

        {COLS.map(([h, links]) => (
          <div key={h}>
            <h4>{h}</h4>
            <ul>
              {links.map(([target, t, isPage]) => (
                <li key={target}>
                  <a
                    href={isPage ? ROUTES[target] : target}
                    onClick={(e) => {
                      e.preventDefault();
                      if (isPage) navigate(target);
                      else navigate('home', target);
                    }}
                  >
                    {t}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4>Get In Touch</h4>
          <ul className="fcontact">
            <li>
              <a href={`mailto:${SITE.email}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <span>{SITE.email}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${SITE.phone.replace(/\s+/g, '')}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                <span>{SITE.phone}</span>
              </a>
            </li>
            <li>
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.3A8.5 8.5 0 1 1 21 11.5z" />
                </svg>
                <span>WhatsApp Counselling</span>
              </a>
            </li>
            <li className="floc">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" />
                <circle cx="12" cy="11" r="2.2" />
              </svg>
              <span>{SITE.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap legal">
        <span>© 2026 {SITE.name}. All rights reserved.</span>
        <span className="fcredit">
          Designed &amp; Developed by{' '}
          <a href="https://www.instagram.com/dev.umxie/" target="_blank" rel="noopener noreferrer">
            developer-umxie
          </a>
        </span>
        <span>
          <a href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Privacy Policy</a>
          {' · '}
          <a href="#/" onClick={(e) => { e.preventDefault(); navigate('home'); }}>Terms</a>
        </span>
      </div>
      <div className="wm" aria-hidden="true">AMPLIFY</div>
    </footer>
  );
}
