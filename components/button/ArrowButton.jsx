import clsx from "clsx";
import Link from "next/link";
import React from "react";

function ArrowButton({
  text = "Request a quote",
  href = "",
  isCircular = false,
  className = "",
  isOnePage = false,
}) {
  if (isOnePage) {
    return (
      <a
        href={href}
        className={clsx(
          "link-hover-anim align-middle",
          isCircular && "link-circle"
        )}
        data-link-animate="y"
      >
        <span className="link-strong link-strong-unhovered">
          {text} <i className="icon-arrow-right size-14" aria-hidden="true"></i>
        </span>
        <span className="link-strong link-strong-hovered" aria-hidden="true">
          {text} <i className="icon-arrow-right size-14" aria-hidden="true"></i>
        </span>
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={clsx(
        "link-hover-anim align-middle",
        isCircular && "link-circle"
      )}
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

export default ArrowButton;
