import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingStats from '@/components/FloatingStats';
import Hero from '@/components/Hero';
import { LanguageProvider } from '@/components/LanguageProvider';
import Nav from '@/components/Nav';
import Process from '@/components/Process';
import Work from '@/components/Work';
import type { LanguageCode } from '@/lib/content';

const HomePage = ({ language = 'en' }: { language?: LanguageCode }) => {
  return (
    <LanguageProvider initialLanguage={language}>
      <main className="bg-black">
        <Nav />
        <div className="h-[73px]" aria-hidden="true" />
        <div className="min-h-screen">
          <Hero />
          <FloatingStats />
        </div>
        <About />
        <Work />
        <Process />
        <Contact />
        <Footer />
      </main>
    </LanguageProvider>
  );
};

export default HomePage;
