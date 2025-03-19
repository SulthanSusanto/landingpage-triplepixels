import AnimatedText from '@/components/common/AnimatedText';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Services from '@/components/landing/Services';

const onePage = false;
const dark = false;
import { brutalistMultipage } from '@/data/menu';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import ParallaxContainer from '@/components/common/ParallaxContainer';
import Experience from '@/components/landing/Experience';
import Link from 'next/link';
import Faq from '@/components/landing/Faq';
import { background_colors } from '@/data/colors';
export const metadata = {
  title: 'Our Services | Triple Pixels Agency',
  description:
    'Discover the services offered by Triple Pixels Agency. From social media management and digital marketing to web development, branding, photography, and videography—everything you need to elevate your brand in the digital space.',
};
export default function ServicesPage() {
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
                    <AnimatedText text="OUR SERVICES" />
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
              className={`page-section scrollSpysection pb-0 ${
                dark ? 'bg-dark-1 light-content' : ''
              } `}
              id="services"
            >
              <div className="container">
                <div className="row">
                  <div className="col-lg-5 mb-md-80">
                    <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
                      <span className="text-outline-2">What I do?</span>
                      <span className="text-outline-1">What I do?</span>
                      <span
                        style={{ color: background_colors }}
                        className="text-outline"
                      >
                        What I do?
                      </span>
                    </h2>
                    <p className="section-text mb-60 mb-md-40 mb-sm-30">
                      <span
                        className="section-title-inline"
                        style={{ backgroundColor: background_colors }}
                      >
                        Why?
                      </span>{' '}
                      I use the power of design to solve complex problems and
                      cultivate business solutions.
                    </p>
                    <div className="local-scroll">
                      <Link
                        href="/contact"
                        className="link-hover-anim underline align-middle"
                        data-link-animate="y"
                      >
                        <span className="link-strong link-strong-unhovered">
                          Request a quote
                        </span>
                        <span
                          className="link-strong link-strong-hovered"
                          aria-hidden="true"
                        >
                          Request a quote
                        </span>
                      </Link>
                    </div>
                  </div>
                  <div className="col-lg-7 col-xl-6 offset-xl-1">
                    {/* Accordion */}
                    <Faq />
                    {/* End Accordion */}
                  </div>
                </div>
                {/* Divider */}
                <div className="page-section">
                  <hr
                    className={`${
                      dark ? 'white opacity-015' : 'black'
                    } black mt-0 mb-0"`}
                  />
                </div>
                {/* End Divider */}
                {/* Steps */}

                <Services />
                {/* End Steps */}
              </div>
            </section>

            <div className="page-section overflow-hidden">
              {/* <Experience /> */}
            </div>
          </main>
          <footer className="footer-1 bg-dark-1 light-content">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
