import Services from "@/components/landing/Services";

const onePage = false;
const dark = false;
import Link from "next/link";
import Faq from "@/components/landing/Faq";
import { background_colors } from "@/data/colors";
import MainLayout from "@/layout/MainLayout";
import H2 from "@/components/text/H2";
import PageHero from "@/containers/PageHero";

export const metadata = {
  title: "Our Services | Triple Pixels Agency",
  description:
    "Discover the services offered by Triple Pixels Agency. From social media management and digital marketing to web development, branding, photography, and videography—everything you need to elevate your brand in the digital space.",
};

export default function ServicesPage() {
  return (
    <MainLayout>
      <PageHero title="Services" id="hero" />

      <section
        className={`page-section scrollSpysection pb-0 ${
          dark ? "bg-dark-1 light-content" : ""
        } `}
        id="services"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-5 mb-md-80">
              <H2>What We Do?</H2>
              <p className="section-text mb-60 mb-md-40 mb-sm-30">
                <span
                  className="section-title-inline"
                  style={{ backgroundColor: background_colors }}
                >
                  Why?
                </span>{" "}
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
                dark ? "white opacity-015" : "black"
              } black mt-0 mb-0"`}
            />
          </div>
          {/* End Divider */}
          {/* Steps */}

          <Services />
          {/* End Steps */}
        </div>
      </section>

      <div className="page-section overflow-hidden">{/* <Experience /> */}</div>
    </MainLayout>
  );
}
