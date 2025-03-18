import AnimatedText from "@/components/common/AnimatedText"
// import Map from "@/components/common/Map"
import Footer from "@/components/Footer"
import Header from "@/components/Header"
import Contact from "@/components/landing/Contact"

const dark = false
import { brutalistMultipage } from "@/data/menu"

import Image from "next/image"
import ParallaxContainer from "@/components/common/ParallaxContainer"
import Experience from "@/components/landing/Experience"
import Services from "@/components/landing/Services"

export const metadata = {
  title:
    "Brutalist Contact || Resonance &mdash; One & Multi Page React Nextjs Creative Template",
  description:
    "Resonance &mdash; One & Multi Page React Nextjs Creative Template",
}
export default function BrutalistContactPage() {
  return (
    <>
      <div className='theme-brutalist'>
        <div className='page' id='top'>
          <nav className='main-nav dark transparent stick-fixed wow-menubar'>
            <Header links={brutalistMultipage} />
          </nav>
          <main id='main'>
            <ParallaxContainer
              className='page-section parallax-5 light-content'
              style={{
                backgroundImage:
                  "url(/assets/images/demo-brutalist/section-bg-1.png)",
              }}
              id='home'
            >
              <div className='container position-relative pt-20 pt-sm-40'>
                <h1 className='hs-title-2 font-alt uppercase mb-0'>
                  <span className='wow charsAnimIn' data-splitting='chars'>
                    <AnimatedText text='Contact' />
                  </span>
                  <span
                    className='section-title-image wow fadeScaleIn'
                    data-wow-delay='0.3s'
                  >
                    <Image
                      src='/assets/images/demo-brutalist/shape-2.svg'
                      alt=''
                      width={35}
                      height={35}
                    />
                  </span>
                </h1>
              </div>
            </ParallaxContainer>
            <section
              className={`page-section  scrollSpysection  ${
                dark ? "bg-dark-1 light-content" : ""
              } `}
              id='contact'
            >
              <div className='container position-relative'>
                <div
                  className='row mb-80 mb-md-50 wow fadeInUp'
                  data-wow-offset='0'
                >
                  <div className='col-lg-5 mb-md-40'>
                    <p className='section-descr-large mb-0'>
                      We’re open to talk to {""}
                      <span className='mark-decoration-2'>good people</span>.
                      Say hello and we’ll start a productive cooperation.
                    </p>
                  </div>

                  <div className='col-lg-7'>
                    <p className='mb-0'>
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Nunc semper aliquam est, a egestas ex vestibulum ac.
                      Curabitur cursus sem vitae arcu placerat cursus. Aenean
                      condimentum, justo eu cursus commodo, dolor mauris porta
                      nisi, vitae placerat diam dolor vel urna. In iaculis
                      placerat est pharetra dignissim.
                    </p>
                  </div>
                </div>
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
                  <span className="text-outline">How I work</span>
                </h2>

                <Services />
              </div>
            </section>
            {/* <div className='google-map'>
              <Map />
            </div> */}
          </main>
          <footer className='footer-1 bg-dark-1 light-content'>
            <Footer />
          </footer>
        </div>
      </div>
    </>
  )
}
