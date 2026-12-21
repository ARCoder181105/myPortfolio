import { Navigation } from '@/components/portfolio/redesign/Navigation';
import { Hero } from '@/components/portfolio/redesign/Hero';
import { Work } from '@/components/portfolio/redesign/Work';
import { MoreProjects } from '@/components/portfolio/redesign/MoreProjects';
import { About } from '@/components/portfolio/redesign/About';
import { Experience } from '@/components/portfolio/redesign/Experience';
import { Education } from '@/components/portfolio/redesign/Education';
import { Capabilities } from '@/components/portfolio/redesign/Capabilities';
import { Contact } from '@/components/portfolio/redesign/Contact';
import { Footer } from '@/components/portfolio/redesign/Footer';

export function PortfolioPage() {
  return (
    <main id="top" className="min-h-screen bg-paper text-ink">
      <Navigation />
      <Hero />
      <Work />
      <MoreProjects />
      <About />
      <Experience />
      <Education />
      <Capabilities />
      <Contact />
      <Footer />
    </main>
  );
}
