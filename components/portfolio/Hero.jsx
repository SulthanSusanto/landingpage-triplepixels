"use client";

import ParallaxContainer from "@/components/common/ParallaxContainer";
import AnimatedText from "@/components/common/AnimatedText";
import Image from "next/image";
import { useRouter } from "next/navigation";

function Hero({ portfolioItem }) {
  const router = useRouter();

  return (
    <ParallaxContainer
      className="page-section bg-dark-alpha-50 parallax-5 light-content"
      style={{
        backgroundImage: `url(${portfolioItem.imgSrc})`,
      }}
    >
      <div className="container position-relative pt-20 pt-sm-40">
        <div className="mb-20">
          <button
            onClick={() => router.back()}
            className="btn btn-mod btn-small btn-border-w btn-circle"
            data-btn-animate="y"
          >
            <span className="btn-animate-y">
              <span className="btn-animate-y-1">
                <i className="icon-arrow-left2" aria-hidden="true"></i> Back to
                previous page
              </span>
              <span className="btn-animate-y-2" aria-hidden="true">
                <i className="icon-arrow-left2" aria-hidden="true"></i> Back to
                previous page
              </span>
            </span>
          </button>
        </div>

        <h1 className="hs-title-2 font-alt uppercase mb-0">
          <span className="wow charsAnimIn" data-splitting="chars">
            <AnimatedText text={portfolioItem.title} />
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
  );
}

export default Hero;
