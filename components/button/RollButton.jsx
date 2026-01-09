import Link from "next/link";
import React from "react";

function RollButton({
  text = "Request a quote",
  href = "",
  className = "",
  isOnePage = false,
}) {
  if (isOnePage) {
    return (
      <a
        href={href}
        className="link-hover-anim underline align-middle"
        data-link-animate="y"
      >
        <span className="link-strong link-strong-unhovered">{text}</span>
        <span className="link-strong link-strong-hovered" aria-hidden="true">
          {text}
        </span>
      </a>
    );
  }
  return (
    <Link
      href={href}
      className={"link-hover-anim underline align-middle " + className}
      data-link-animate="y"
    >
      <span className="link-strong link-strong-unhovered">{text}</span>
      <span className="link-strong link-strong-hovered" aria-hidden="true">
        {text}
      </span>
    </Link>
  );
}

export default RollButton;
