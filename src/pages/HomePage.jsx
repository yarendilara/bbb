import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Marquee from '../components/sections/Marquee';
import Services from '../components/sections/Services';
import Stats from '../components/sections/Stats';
import Work from '../components/sections/Work';
import Testimonials from '../components/sections/Testimonials';
import Team from '../components/sections/Team';
import Contact from '../components/sections/Contact';

export default function HomePage() {
  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Stats />
        <Work />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
