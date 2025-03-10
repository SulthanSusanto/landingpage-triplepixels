import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Home from "@/components/landing";
import Hero from "@/components/landing/Hero";
import { brutalistMultipage } from "@/data/menu";
import dynamic from "next/dynamic";
import ParallaxContainer from "@/components/common/ParallaxContainer";
import Image from "next/image";

export const metadata = {
  title: "Social Media | Triple Pixels Agency",
  description:
    "Triple Pixels Agency is a social media, digital marketing, and creative agency based in Bali. We specialize in social media management, web development, branding, photoshoots, and videography—helping your brand stand out and grow in the digital space.",
};

export default function LandingPage() {
  return (
    <div
      className="coming-soon-container"
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        <Image
          src="/assets/images/triple-pixels/coming-soon.jpeg"
          alt="Coming Soon"
          layout="fill"
          objectFit="cover"
          priority
          quality={100}
        />
      </div>
    </div>
  );
}
