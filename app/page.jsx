import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Home from '@/components/landing';
import Hero from '@/components/landing/Hero';
import { brutalistMultipage } from '@/data/menu';
import dynamic from 'next/dynamic';
import ParallaxContainer from '@/components/common/ParallaxContainer';

export const metadata = {
  title:
    'Home 3 Main Demo MultiPage || Resonance &mdash; One & Multi Page React Nextjs Creative Template',
  description:
    'Resonance &mdash; One & Multi Page React Nextjs Creative Template',
};

export default function LandingPage() {
  return (
    <>
      <div className="theme-brutalist">
        <div className="page" id="top">
          <nav className="main-nav dark transparent stick-fixed wow-menubar">
            <Header links={brutalistMultipage} />
          </nav>
          <main id="main">
            <ParallaxContainer
              className="home-section parallax-5 light-content scrollSpysection"
              style={{
                backgroundImage:
                  'url(/assets/images/demo-brutalist/section-3px.jpg)',
              }}
              id="home"
            >
              <Hero />
            </ParallaxContainer>

            <Home />
          </main>
          <footer className="page-section footer-1 bg-dark-1 light-content">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
