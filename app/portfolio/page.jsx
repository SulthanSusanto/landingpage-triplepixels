import Portfolio from "@/components/landing/Portfolio";

const onePage = false;
const dark = false;

import ParallaxContainer from "@/components/common/ParallaxContainer";
import { background_colors } from "@/data/colors";
import MainLayout from "@/layout/MainLayout";
import H1 from "@/components/text/H1";
import H2 from "@/components/text/H2";
import ArrowButton from "@/components/button/ArrowButton";
import RollButton from "@/components/button/RollButton";
export const metadata = {
  title: "Our Work | Triple Pixels Agency Portfolio",
  description:
    "Explore our portfolio at Triple Pixels Agency. From social media management and web development to branding, photography, and videography—see how we've helped businesses grow and stand out in the digital space.",
};
export default function PortfolioPage() {
  return (
    <MainLayout>
      <ParallaxContainer
        className="page-section parallax-5 light-content"
        style={{
          backgroundImage:
            "url(/assets/images/demo-brutalist/section-bg-1.png)",
        }}
        id="home"
      >
        <div className="container position-relative pt-20 pt-sm-40">
          <H1>Selected Works</H1>
        </div>
      </ParallaxContainer>
      <section
        className={`page-section scrollSpysection  ${
          dark ? "bg-dark-1 light-content" : ""
        } `}
        id="portfolio"
      >
        <div className="container position-relative">
          <div className="row mb-100 mb-md-80 mb-sm-40">
            <div className="col-md-8 col-lg-9 mb-sm-30">
              <p className="section-descr-large mb-0 wow fadeInUp">
                We believe in making{" "}
                <span className="mark-decoration-2">the best work</span>, and
                being the best to work with. We help brands &amp; businesses
                stand out in the changing digital landscape.
              </p>
            </div>
            <div className="col-md-4 col-lg-3 text-end pt-20 pt-md-10 pt-sm-0 local-scroll">
              {/* brutalist-portfolio */}
              <ArrowButton
                text="Contact Us"
                href={`/contact${dark ? "-dark" : ""}`}
              />
            </div>
          </div>
          {/* Portfolio Grid */}
          <Portfolio />
          {/* End Portfolio Grid */}
          <LikeWhatYouSee />
        </div>
      </section>
    </MainLayout>
  );
}

function LikeWhatYouSee() {
  return (
    <div className="page-section" style={{ paddingBottom: 0 }}>
      <div className="container text-center">
        <div className="row">
          <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
            <H2>Like what you see?</H2>

            <p className="section-text mb-60 mb-md-40 mb-sm-30">
              <span
                className="section-title-inline"
                style={{ backgroundColor: background_colors }}
              >
                WOW!
              </span>{" "}
              Are you impressed by my portfolio of creative works? If so, I
              invite you to take the next step and get in touch with me. By
              contacting me, you can benefit from a complimentary online
              consultation tailored specifically to your brand.
            </p>

            <div className="local-scroll">
              <RollButton href="/contact" text="Start a Project" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
