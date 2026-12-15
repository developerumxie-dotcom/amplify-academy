# Amplify Academy website

React (Vite) version of the Amplify Academy "Career Launchpad" site: black and electric lime, glassmorphism UI.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve the production build
```

Needs Node.js 18 or newer. Deploy `dist/` to Vercel, Netlify or any static host.

## Structure

```
src/
  main.jsx            entry (CSS order: theme → sections → global)
  App.jsx             puts the sections in page order
  leads.js            form submit (set VITE_LEADS_ENDPOINT in .env)
  styles/theme.css    colours, fonts, base, glass, buttons
  styles/global.css   responsive rules, reduced motion, premium polish layer
  data/content.js     ALL text, lists and placeholders
  hooks/useMotion.js  scroll spy, in-view, parallax, magnetic, tilt, count-up
  components/         ui.jsx, Modal, Navbar, Footer, Overlays (each with .css)
  sections/           Hero, Programs, Curriculum, AiLab, Agency, Challenge,
                      Showcase, Trust, Audience, Admissions, Closing (each with .css)
  assets/             logo, mascot, images
```

## Still to add (marked with dashed "To be confirmed" tags on the site)

- Original 3D eagle mascot (hero, roadmap, final CTA) and the official logo
- Fees, batch dates, final duration, eligibility
- Phone, WhatsApp, email and social links (`SITE` in `data/content.js`)
- Real mentors, projects, agency photos and verified student stories
- Lead destination for the form (`.env` → `VITE_LEADS_ENDPOINT`)
