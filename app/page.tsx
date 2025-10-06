import Header from './components/Header';
import Hero from './components/Hero';
import FirmPhilosophy from './components/FirmPhilosophy';
import HighlightedProjects from './components/HighlightedProjects'; 
import ContactCTA from './components/ContactCTA'; // Import the new CTA
import Footer from './components/Footer';         // Import the new Footer
import { FadeIn } from './components/FadeIn';

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      
      <FadeIn>
        <FirmPhilosophy />
      </FadeIn>

      <FadeIn>
        <HighlightedProjects />
      </FadeIn>
      
      <FadeIn>
        <ContactCTA />
      </FadeIn>

      <Footer />
    </main>
  );
}