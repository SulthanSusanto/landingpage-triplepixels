import React from "react";
import StartBadge from "./StartBadge";

function SectionSubtitle({ prefix = "", children }) {
  return (
    <p className="section-text mb-60 mb-md-40 mb-sm-30">
      {prefix && <StartBadge>{prefix}</StartBadge>}
      <span>{children}</span>
    </p>
  );
}

export default SectionSubtitle;
