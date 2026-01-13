import Features from "@/components/landing/Features";
const onePage = false;
const dark = false;

import Image from "next/image";
import MainLayout from "@/layout/MainLayout";
import H2 from "@/components/text/H2";
import RollButton from "@/components/button/RollButton";
import PageHero from "@/containers/PageHero";
import SectionSubtitle from "@/components/text/SectionSubtitle";

export const metadata = {
  title: "About Us | Triple Pixels Agency",
  description:
    "Learn more about Triple Pixels Agency, a leading digital marketing and creative agency based in Bali. We specialize in social media management, web development, branding, paid advertising, photoshoots, and videography—helping businesses grow and thrive in the digital space.",
};

const data = {
  about: {
    title: "About",
    subtitle:
      "Triple Pixels is the creative force behind brands that demand attention. We craft bold identities, create scroll-stopping content, and build high-performing websites that drive real results. With strategic social media management, sleek web development, and powerful branding, we turn businesses into digital powerhouses. No fluff—just impact. Let’s dominate the digital space.",
    imgSrc: "/assets/images/triple-pixels/about/section-2.jpg",
    buttonText: "Learn More",
    buttonHref: "",
  },
};

export default function AboutPage() {
  return (
    <MainLayout>
      <PageHero title="About Studio" id="hero" />

      <section
        className={`page-section  scrollSpysection  pb-0 ${
          dark ? "bg-dark-1 light-content" : ""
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
                  src={data.about.imgSrc}
                  className="w-100 wow scaleOutIn"
                  alt="Image Description"
                />
              </div>
            </div>
            <div className="col-md-7 col-lg-6 offset-lg-1 d-flex align-items-center mb-sm-80">
              <div className="wow fadeInUp">
                <H2>{data.about.title}</H2>
                <SectionSubtitle prefix="Who?">
                  {data.about.subtitle}
                </SectionSubtitle>
                <div className="local-scroll">
                  <RollButton text="Learn More" isOnePage={onePage}>
                    {data.about.buttonText}
                  </RollButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`page-section overflow-hidden  ${
          dark ? "bg-dark-1 light-content" : ""
        }`}
        id="features"
        style={{ paddingBottom: 0 }}
      >
        <Features />
      </section>
      <section
        className={`page-section ${dark ? "bg-dark-1 light-content" : ""} `}
        id="testimonials"
      >
        {/* <Testimonials /> */}
      </section>
    </MainLayout>
  );
}
