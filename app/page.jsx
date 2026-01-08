import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Home from "@/components/landing";
import Hero from "@/components/landing/Hero";
import { brutalistMultipage } from "@/data/menu";
import dynamic from "next/dynamic";
import ParallaxContainer from "@/components/common/ParallaxContainer";

export const metadata = {
  title: "Digital Marketing | Triple Pixels Agency",
  description:
    "Triple Pixels Agency is a digital marketing and creative agency based in Bali. We specialize in social media management, web development, branding, paid advertising, photoshoots, and videography—helping your brand grow and stand out in the digital space.",
  other: {
    "google-site-verification": "XdyusdN04sS6VP4fzxz4PY64rSZWZt4N8W4mOxexoiQ",
  },
};

export default function LandingPage() {
  return (
    <>
      <div className="theme-brutalist">
        <div className="page" id="top">
          <nav className="main-nav dark transparent stick-fixed wow-menubar">
            <Header links={brutalistMultipage} />
          </nav>
          <main id="main">
            <ParallaxContainer
              className="home-section parallax-5 light-content scrollSpysection"
              style={{
                backgroundImage:
                  "url(/assets/images/demo-brutalist/section-3px.jpg)",
              }}
              id="home"
            >
              <Hero />
            </ParallaxContainer>

            <Home />
          </main>
          <footer className="footer-1 bg-dark-1 light-content">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
