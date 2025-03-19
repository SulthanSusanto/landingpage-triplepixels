import AnimatedText from '@/components/common/AnimatedText';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Features from '@/components/landing/Features';
const onePage = false;
const dark = false;
import { brutalistMultipage } from '@/data/menu';
import { background_colors } from '@/data/colors';

import Image from 'next/image';
import ParallaxContainer from '@/components/common/ParallaxContainer';
import Link from 'next/link';
import Testimonials from '@/components/about/Testimonials';
export const metadata = {
  title: 'About Us | Triple Pixels Agency',
  description:
    'Learn more about Triple Pixels Agency, a leading digital marketing and creative agency based in Bali. We specialize in social media management, web development, branding, paid advertising, photoshoots, and videography—helping businesses grow and thrive in the digital space.',
};

export default function AboutPage() {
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
                    <AnimatedText text="About Studio" />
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
              className={`page-section  scrollSpysection  pb-0 ${
                dark ? 'bg-dark-1 light-content' : ''
              } `}
              id="about"
            >
              <div className="container">
                <div className="row">
                  <div className="col-md-5 order-last order-md-first">
                    <div className="overflow-hidden">
                      <Image
                        width={800}
                        height={1095}
                        src="/assets/images/triple-pixels/about/section-2.jpg"
                        className="w-100 wow scaleOutIn"
                        alt="Image Description"
                      />
                    </div>
                  </div>
                  <div className="col-md-7 col-lg-6 offset-lg-1 d-flex align-items-center mb-sm-80">
                    <div className="wow fadeInUp">
                      <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
                        <span className="text-outline-2" aria-hidden="true">
                          About
                        </span>
                        <span className="text-outline-1 " aria-hidden="true">
                          About
                        </span>
                        <span
                          style={{ color: background_colors }}
                          className="text-outline"
                        >
                          About
                        </span>
                      </h2>
                      <p className="section-text mb-60 mb-md-40 mb-sm-30">
                        <span
                          style={{ backgroundColor: background_colors }}
                          className="section-title-inline"
                        >
                          Who?
                        </span>
                        Triple Pixels is the creative force behind brands that
                        demand attention. We craft bold identities, create
                        scroll-stopping content, and build high-performing
                        websites that drive real results. With strategic social
                        media management, sleek web development, and powerful
                        branding, we turn businesses into digital powerhouses.
                        No fluff—just impact. Let’s dominate the digital space.
                      </p>
                      <div className="local-scroll">
                        {onePage ? (
                          <a
                            href="#services"
                            className="link-hover-anim underline align-middle"
                            data-link-animate="y"
                          >
                            <span className="link-strong link-strong-unhovered">
                              Learn more{' '}
                              <span className="visually-hidden">about us</span>
                            </span>
                            <span
                              className="link-strong link-strong-hovered"
                              aria-hidden="true"
                            >
                              Learn more{' '}
                              <span className="visually-hidden">about us</span>
                            </span>
                          </a>
                        ) : (
                          <Link
                            href="#features"
                            className="link-hover-anim underline align-middle"
                            data-link-animate="y"
                          >
                            <span className="link-strong link-strong-unhovered">
                              Learn more{' '}
                              <span className="visually-hidden">about us</span>
                            </span>
                            <span
                              className="link-strong link-strong-hovered"
                              aria-hidden="true"
                            >
                              Learn more{' '}
                              <span className="visually-hidden">about us</span>
                            </span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section
              className={`page-section overflow-hidden  ${
                dark ? 'bg-dark-1 light-content' : ''
              }`}
              id="features"
              style={{ paddingBottom: 0 }}
            >
              <Features />
            </section>
            <section
              className={`page-section ${
                dark ? 'bg-dark-1 light-content' : ''
              } `}
              id="testimonials"
            >
              {/* <Testimonials /> */}
            </section>
          </main>
          <footer className="footer-1 bg-dark-1 light-content">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
