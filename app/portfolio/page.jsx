import AnimatedText from '@/components/common/AnimatedText';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Portfolio from '@/components/landing/Portfolio';

const onePage = false;
const dark = false;
import { brutalistMultipage } from '@/data/menu';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import ParallaxContainer from '@/components/common/ParallaxContainer';
import { background_colors } from '@/data/colors';
export const metadata = {
  title: 'Our Work | Triple Pixels Agency Portfolio',
  description:
    "Explore our portfolio at Triple Pixels Agency. From social media management and web development to branding, photography, and videography—see how we've helped businesses grow and stand out in the digital space.",
};
export default function PortfolioPage() {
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
                    <AnimatedText text="SELECTED WORKS" />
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
              className={`page-section scrollSpysection  ${
                dark ? 'bg-dark-1 light-content' : ''
              } `}
              id="portfolio"
            >
              <div className="container position-relative">
                <div className="row mb-100 mb-md-80 mb-sm-40">
                  <div className="col-md-8 col-lg-9 mb-sm-30">
                    <p className="section-descr-large mb-0 wow fadeInUp">
                      We believe in making{' '}
                      <span className="mark-decoration-2">the best work</span>,
                      and being the best to work with. We help brands &amp;
                      businesses stand out in the changing digital landscape.
                    </p>
                  </div>
                  <div className="col-md-4 col-lg-3 text-end pt-20 pt-md-10 pt-sm-0 local-scroll">
                    {/* brutalist-portfolio */}

                    <Link
                      href={`/contact${dark ? '-dark' : ''}`}
                      className="link-hover-anim align-middle"
                      data-link-animate="y"
                    >
                      <span className="link-strong link-strong-unhovered">
                        Contact Us{' '}
                        <i
                          className="icon-arrow-right size-14"
                          aria-hidden="true"
                        ></i>
                      </span>
                      <span
                        className="link-strong link-strong-hovered"
                        aria-hidden="true"
                      >
                        Contact Us{' '}
                        <i
                          className="icon-arrow-right size-14"
                          aria-hidden="true"
                        ></i>
                      </span>
                    </Link>
                  </div>
                </div>
                {/* Portfolio Grid */}
                <Portfolio />
                {/* End Portfolio Grid */}
                <div className="page-section" style={{ paddingBottom: 0 }}>
                  <div className="container text-center">
                    <div className="row">
                      <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
                        <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
                          <span className="text-outline-2" aria-hidden="true">
                            Like what you see?
                          </span>
                          <span className="text-outline-1" aria-hidden="true">
                            Like what you see?
                          </span>
                          <span
                            style={{ color: background_colors }}
                            className="text-outline"
                          >
                            Like what you see?
                          </span>
                        </h2>

                        <p className="section-text mb-60 mb-md-40 mb-sm-30">
                          <span
                            className="section-title-inline"
                            style={{ backgroundColor: background_colors }}
                          >
                            WOW!
                          </span>{' '}
                          Are you impressed by my portfolio of creative works?
                          If so, I invite you to take the next step and get in
                          touch with me. By contacting me, you can benefit from
                          a complimentary online consultation tailored
                          specifically to your brand.
                        </p>

                        <div className="local-scroll">
                          <Link
                            href="/contact"
                            className="link-hover-anim underline align-middle"
                            data-link-animate="y"
                          >
                            <span className="link-strong link-strong-unhovered">
                              Start a Project
                            </span>
                            <span
                              className="link-strong link-strong-hovered"
                              aria-hidden="true"
                            >
                              Start a Project
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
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
