import React from "react";
import AnimatedText from "../common/AnimatedText";
import Image from "next/image";

function H1({ children }) {
  return (
    <h1 className="hs-title-2 font-alt uppercase mb-0">
      <span className="wow charsAnimIn" data-splitting="chars">
        <AnimatedText text={children} />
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
  );
}

export default H1;
