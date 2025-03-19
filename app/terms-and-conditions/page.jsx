import AnimatedText from '@/components/common/AnimatedText';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ParallaxContainer from '@/components/common/ParallaxContainer';
import Image from 'next/image';

const dark = false;
import { brutalistMultipage } from '@/data/menu';

export const metadata = {
  title: 'Terms and Conditions || Triple Pixels - Web Design and Development',
  description:
    'Terms and Conditions for Triple Pixels services and website usage.',
};

function TermsAndConditions() {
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
                    <AnimatedText text="Terms and Conditions" />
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
              className={`page-section scrollSpysection ${
                dark ? 'bg-dark-1 light-content' : ''
              } `}
              id="terms"
            >
              <div className="container position-relative">
                <div
                  className="row mb-80 mb-md-50 wow fadeInUp"
                  data-wow-offset="0"
                >
                  <div className="col-lg-5 mb-md-40">
                    <p className="section-descr-large mb-0">
                      Please read these terms carefully before using our{' '}
                      <span className="mark-decoration-2">services</span>.
                    </p>
                  </div>

                  <div className="col-lg-7">
                    <p className="mb-40">
                      By accessing or using our website and services, you agree
                      to be bound by these Terms and Conditions. These terms
                      apply to all visitors, users, and others who access or use
                      the Triple Pixels website and services.
                    </p>
                  </div>
                </div>

                <div className="row mb-80 mb-md-50">
                  <div className="col-lg-12">
                    <h2 className="section-title-medium font-alt mb-30">
                      1. Acceptance of Terms
                    </h2>
                    <p className="mb-30">
                      By accessing and using the Triple Pixels website and
                      services, you acknowledge that you have read, understood,
                      and agree to be bound by these Terms and Conditions. If
                      you do not agree with any part of these terms, you may not
                      use our services.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      2. Services
                    </h2>
                    <p className="mb-30">
                      Triple Pixels provides web design, development, digital
                      marketing, and related services to help businesses
                      establish and enhance their online presence. We reserve
                      the right to modify, suspend, or discontinue any part of
                      our services at any time without prior notice.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      3. Intellectual Property
                    </h2>
                    <p className="mb-30">
                      All content on the Triple Pixels website, including but
                      not limited to text, graphics, logos, images, audio clips,
                      digital downloads, data compilations, and software, is the
                      property of Triple Pixels or its content suppliers and is
                      protected by international copyright laws.
                    </p>
                    <p className="mb-30">
                      Upon full payment for our services, clients will receive
                      ownership rights to the final deliverables as specified in
                      their individual service agreements. However, Triple
                      Pixels retains the right to display and reference all
                      completed work for portfolio and promotional purposes
                      unless explicitly agreed otherwise in writing.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      4. User Conduct
                    </h2>
                    <p className="mb-30">
                      When using our website or services, you agree not to:
                    </p>
                    <ul className="mb-30">
                      <li>Violate any applicable laws or regulations</li>
                      <li>Infringe upon the rights of others</li>
                      <li>Upload or transmit viruses or malicious code</li>
                      <li>
                        Attempt to gain unauthorized access to our systems
                      </li>
                      <li>
                        Engage in any activity that could damage, disable, or
                        impair our services
                      </li>
                    </ul>

                    <h2 className="section-title-medium font-alt mb-30">
                      5. Payment and Billing
                    </h2>
                    <p className="mb-30">
                      Payment terms for our services will be outlined in
                      individual service agreements. Unless otherwise specified,
                      invoices are due upon receipt. Late payments may result in
                      service interruptions or additional fees.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      6. Limitation of Liability
                    </h2>
                    <p className="mb-30">
                      Triple Pixels shall not be liable for any indirect,
                      incidental, special, consequential, or punitive damages
                      resulting from your use of or inability to use our
                      services. In no event shall our total liability exceed the
                      amount paid by you for the services in question.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      7. Privacy Policy
                    </h2>
                    <p className="mb-30">
                      Your use of our website and services is also governed by
                      our Privacy Policy, which outlines how we collect, use,
                      and protect your personal information.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      8. Termination
                    </h2>
                    <p className="mb-30">
                      We reserve the right to terminate or suspend your access
                      to our services immediately, without prior notice or
                      liability, for any reason, including breach of these Terms
                      and Conditions.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      9. Governing Law
                    </h2>
                    <p className="mb-30">
                      These Terms and Conditions shall be governed by and
                      construed in accordance with the laws of the jurisdiction
                      in which Triple Pixels operates, without regard to its
                      conflict of law principles.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      10. Changes to Terms
                    </h2>
                    <p className="mb-30">
                      Triple Pixels reserves the right to modify these Terms and
                      Conditions at any time. We will provide notice of
                      significant changes by updating the date at the top of
                      these terms and, where appropriate, notifying you
                      directly. Your continued use of our services after such
                      changes constitutes your acceptance of the new terms.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      11. Contact Us
                    </h2>
                    <p className="mb-30">
                      If you have any questions about these Terms and
                      Conditions, please contact us through our contact page or
                      at the information provided on our website.
                    </p>

                    <p className="section-descr-large mt-60">
                      Last updated: March 19, 2025
                    </p>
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

export default TermsAndConditions;
