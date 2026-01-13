import React from "react";
import ParallaxContainer from "@/components/common/ParallaxContainer";
import H1 from "@/components/text/H1";

function PageHero({
  id = "hero",
  backgroundImg = "url(/assets/images/demo-brutalist/section-bg-1.png)",
  title = "",
  description = "", // TODO
}) {
  return (
    <ParallaxContainer
      className="page-section parallax-5 light-content"
      style={{
        backgroundImage: backgroundImg,
      }}
      id={id}
    >
      <div className="container position-relative pt-20 pt-sm-40">
        <H1>{title}</H1>
      </div>
    </ParallaxContainer>
  );
}

export default PageHero;
