import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Home from '@/components/landing';
import Hero from '@/components/landing/Hero';
import { brutalistMultipage } from '@/data/menu';
import dynamic from 'next/dynamic';
import ParallaxContainer from '@/components/common/ParallaxContainer';

export const metadata = {
  title: 'Social Media | Triple Pixels Agency',
  description:
    'Triple Pixels Agency is a social media, digital marketing, and creative agency based in Bali. We specialize in social media management, web development, branding, photoshoots, and videography—helping your brand stand out and grow in the digital space.',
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
