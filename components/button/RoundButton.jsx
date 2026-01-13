import Link from "next/link";
import React from "react";

function RoundButton({ text = "Request a quote", href = "", className = "" }) {
  return (
    <Link
      href={href}
      className="link-hover-anim link-circle align-middle"
      data-link-animate="y"
    >
      <span className="link-strong link-strong-unhovered">
        {text} <i className="icon-arrow-right size-14" aria-hidden="true"></i>
      </span>
      <span className="link-strong link-strong-hovered" aria-hidden="true">
        {text} <i className="icon-arrow-right size-14" aria-hidden="true"></i>
      </span>
    </Link>
  );
}

export default RoundButton;
