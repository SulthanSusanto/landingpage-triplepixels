// import Map from "@/components/common/Map"
import Contact from "@/components/landing/Contact";

const dark = false;

import Experience from "@/components/landing/Experience";
import Services from "@/components/landing/Services";
import MainLayout from "@/layout/MainLayout";
import H2 from "@/components/text/H2";
import PageHero from "@/containers/PageHero";

const data = {
  contact: {
    title: "Contact Us",
    description:
      "Have a question? Just drop me a line via email or make a WhatsApp call. I am available for new projects and interesting ideas.",
  },
};

export const metadata = {
  title: "Contact Us | Triple Pixels Agency",
  description:
    "Get in touch with Triple Pixels Agency! Whether you need social media management, digital marketing, web development, branding, or content creation, we're here to help. Let's bring your brand to the next level!",
};
export default function BrutalistContactPage() {
  return (
    <MainLayout>
      <PageHero title="Contact" id="hero" />

      <section
        className={`page-section  scrollSpysection  ${
          dark ? "bg-dark-1 light-content" : ""
        } `}
        id="contact"
        style={{ paddingBottom: 0 }}
      >
        <div className="container position-relative">
          <Contact
            heading={data.contact.title}
            description={data.contact.description}
          />
        </div>
      </section>
      <div className="page-section overflow-hidden ">
        <Experience className="pt-40 pb-40" />
      </div>
      <section className="page-section pt-0 mt-0">
        <div className="container">
          <H2>How We Work</H2>
          <Services />
        </div>
      </section>
      {/* <div className='google-map'>
              <Map />
            </div> */}
    </MainLayout>
  );
}
