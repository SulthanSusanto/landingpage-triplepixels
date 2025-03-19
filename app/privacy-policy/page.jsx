import AnimatedText from "@/components/common/AnimatedText";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ParallaxContainer from "@/components/common/ParallaxContainer";
import Image from "next/image";

const dark = false;
import { brutalistMultipage } from "@/data/menu";

export const metadata = {
  title: "Privacy Policy || Triple Pixels - Web Design and Development",
  description: "Privacy Policy for Triple Pixels services and website usage.",
};

function PrivacyPolicy() {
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
                  "url(/assets/images/demo-brutalist/section-bg-1.png)",
              }}
              id="home"
            >
              <div className="container position-relative pt-20 pt-sm-40">
                <h1 className="hs-title-2 font-alt uppercase mb-0">
                  <span className="wow charsAnimIn" data-splitting="chars">
                    <AnimatedText text="Privacy Policy" />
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
                dark ? "bg-dark-1 light-content" : ""
              } `}
              id="privacy"
            >
              <div className="container position-relative">
                <div
                  className="row mb-80 mb-md-50 wow fadeInUp"
                  data-wow-offset="0"
                >
                  <div className="col-lg-5 mb-md-40">
                    <p className="section-descr-large mb-0">
                      Your privacy matters to us. Here's how we handle your{" "}
                      <span className="mark-decoration-2">information</span>.
                    </p>
                  </div>

                  <div className="col-lg-7">
                    <p className="mb-40">
                      This Privacy Policy outlines how Triple Pixels collects,
                      uses, and protects your personal information when you use
                      our website and services. We are committed to ensuring
                      your privacy is protected and maintaining your trust.
                    </p>
                  </div>
                </div>

                <div className="row mb-80 mb-md-50">
                  <div className="col-lg-12">
                    <h2 className="section-title-medium font-alt mb-30">
                      1. Information We Collect
                    </h2>
                    <p className="mb-30">
                      We may collect the following types of information:
                    </p>
                    <ul className="mb-30">
                      <li>
                        <strong>Personal Information:</strong> Name, email
                        address, phone number, and other contact details you
                        provide when contacting us or using our services.
                      </li>
                      <li>
                        <strong>Website Usage Data:</strong> Information about
                        how you use our website, including IP address, browser
                        type, pages visited, and time spent on the site.
                      </li>
                      <li>
                        <strong>Client Project Information:</strong> Details
                        related to projects we undertake for clients, including
                        design preferences, business requirements, and feedback.
                      </li>
                    </ul>

                    <h2 className="section-title-medium font-alt mb-30">
                      2. How We Use Your Information
                    </h2>
                    <p className="mb-30">
                      We use the information we collect for the following
                      purposes:
                    </p>
                    <ul className="mb-30">
                      <li>To provide and improve our services</li>
                      <li>
                        To communicate with you about your inquiries or projects
                      </li>
                      <li>
                        To send you updates about our services or relevant
                        industry information (with your consent)
                      </li>
                      <li>
                        To analyze website usage and improve user experience
                      </li>
                      <li>
                        To ensure the security and proper functionality of our
                        website
                      </li>
                    </ul>

                    <h2 className="section-title-medium font-alt mb-30">
                      3. Data Protection and Security
                    </h2>
                    <p className="mb-30">
                      We implement appropriate security measures to protect your
                      personal information against unauthorized access,
                      alteration, disclosure, or destruction. However, no method
                      of internet transmission or electronic storage is 100%
                      secure, and we cannot guarantee absolute security.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      4. Cookies and Tracking Technologies
                    </h2>
                    <p className="mb-30">
                      Our website uses cookies and similar tracking technologies
                      to enhance your browsing experience and collect
                      information about how you use our site. You can control
                      cookie settings through your browser preferences, but
                      disabling cookies may affect certain features of our
                      website.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      5. Third-Party Services
                    </h2>
                    <p className="mb-30">
                      We may use third-party services such as analytics tools,
                      payment processors, and communication platforms that
                      collect, use, and process information. These service
                      providers have their own privacy policies addressing how
                      they handle your information.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      6. Data Retention
                    </h2>
                    <p className="mb-30">
                      We retain your personal information for as long as
                      necessary to fulfill the purposes outlined in this Privacy
                      Policy, unless a longer retention period is required or
                      permitted by law. When no longer required, we will
                      securely delete or anonymize your information.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      7. Your Rights
                    </h2>
                    <p className="mb-30">
                      Depending on your location, you may have certain rights
                      regarding your personal information, including:
                    </p>
                    <ul className="mb-30">
                      <li>
                        The right to access the personal information we hold
                        about you
                      </li>
                      <li>
                        The right to request correction of inaccurate
                        information
                      </li>
                      <li>The right to request deletion of your information</li>
                      <li>
                        The right to restrict or object to our processing of
                        your information
                      </li>
                      <li>The right to data portability</li>
                      <li>
                        The right to withdraw consent (where processing is based
                        on consent)
                      </li>
                    </ul>
                    <p className="mb-30">
                      To exercise these rights, please contact us using the
                      information provided in the "Contact Us" section.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      8. Children's Privacy
                    </h2>
                    <p className="mb-30">
                      Our services are not directed to individuals under the age
                      of 16. We do not knowingly collect personal information
                      from children. If you believe we have inadvertently
                      collected information from a child, please contact us to
                      have it removed.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      9. International Data Transfers
                    </h2>
                    <p className="mb-30">
                      Your information may be transferred to and processed in
                      countries other than your country of residence, which may
                      have different data protection laws. We ensure appropriate
                      safeguards are in place to protect your information when
                      transferred internationally.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      10. Changes to This Privacy Policy
                    </h2>
                    <p className="mb-30">
                      We may update this Privacy Policy from time to time to
                      reflect changes in our practices or legal requirements. We
                      will notify you of significant changes by posting a notice
                      on our website or sending a direct notification when
                      appropriate. We encourage you to review this policy
                      periodically.
                    </p>

                    <h2 className="section-title-medium font-alt mb-30">
                      11. Contact Us
                    </h2>
                    <p className="mb-30">
                      If you have any questions, concerns, or requests regarding
                      this Privacy Policy or how we handle your personal
                      information, please contact us through our contact page or
                      at the contact information provided on our website.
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

export default PrivacyPolicy;
