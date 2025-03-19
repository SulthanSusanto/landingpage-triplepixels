import AnimatedText from '@/components/common/AnimatedText';
// import Map from "@/components/common/Map"
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Contact from '@/components/landing/Contact';

const dark = false;
import { brutalistMultipage } from '@/data/menu';

import Image from 'next/image';
import ParallaxContainer from '@/components/common/ParallaxContainer';
import Experience from '@/components/landing/Experience';
import Services from '@/components/landing/Services';
import { background_colors } from '@/data/colors';

export const metadata = {
  title: 'Contact Us | Triple Pixels Agency',
  description:
    "Get in touch with Triple Pixels Agency! Whether you need social media management, digital marketing, web development, branding, or content creation, we're here to help. Let's bring your brand to the next level!",
};
export default function BrutalistContactPage() {
  return (
    <>
      <div className="theme-brutalist">
        <div className="page" id="top">
          <nav className="main-nav dark transparent stick-fixed wow-menubar">
            <Header links={brutalistMultipage} />
          </nav>
          <main id="main">
            <ParallaxContainer
              className="page-section parallax-5 light-content"
              style={{
                backgroundImage:
                  'url(/assets/images/demo-brutalist/section-bg-1.png)',
              }}
              id="home"
            >
              <div className="container position-relative pt-20 pt-sm-40">
                <h1 className="hs-title-2 font-alt uppercase mb-0">
                  <span className="wow charsAnimIn" data-splitting="chars">
                    <AnimatedText text="Contact" />
                  </span>
                  <span
                    className="section-title-image wow fadeScaleIn"
                    data-wow-delay="0.3s"
                  >
                    <Image
                      src="/assets/images/demo-brutalist/shape-2.svg"
                      alt=""
                      width={35}
                      height={35}
                    />
                  </span>
                </h1>
              </div>
            </ParallaxContainer>
            <section
              className={`page-section  scrollSpysection  ${
                dark ? 'bg-dark-1 light-content' : ''
              } `}
              id="contact"
              style={{ paddingBottom: 0 }}
            >
              <div className="container position-relative">
                <Contact />
              </div>
            </section>
            <div className="page-section overflow-hidden ">
              <Experience className="pt-40 pb-40" />
            </div>
            <section className="page-section pt-0 mt-0">
              <div className="container">
                <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
                  <span className="text-outline-2" aria-hidden="true">
                    How I work
                  </span>
                  <span className="text-outline-1" aria-hidden="true">
                    How I work
                  </span>
                  <span
                    style={{ color: background_colors }}
                    className="text-outline"
                  >
                    How I work
                  </span>
                </h2>

                <Services />
              </div>
            </section>
            {/* <div className='google-map'>
              <Map />
            </div> */}
          </main>
          <footer className="footer-1 bg-dark-1 light-content">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
