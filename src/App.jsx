import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Overlays from './components/Overlays.jsx';
import Hero from './sections/Hero.jsx';
import Programs from './sections/Programs.jsx';
import Curriculum from './sections/Curriculum.jsx';
import Challenge from './sections/Challenge.jsx';
import Showcase from './sections/Showcase.jsx';
import { Certificate } from './sections/Trust.jsx';
import Audience from './sections/Audience.jsx';
import Admissions from './sections/Admissions.jsx';
import Closing from './sections/Closing.jsx';
import { useMagnetic } from './hooks/useMotion.js';

export default function App() {
  useMagnetic();
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Programs />
        <Curriculum />
        <Challenge />
        <Showcase />
        <Certificate />
        <Audience />
        <Admissions />
        <Closing />
      </main>
      <Footer />
      <Overlays />
    </>
  );
}
