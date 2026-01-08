import { background_colors } from "@/data/colors";
import React from "react";

function StartBadge({ children }) {
  return (
    <span
      style={{ backgroundColor: background_colors }}
      className="section-title-inline"
    >
      {children}
    </span>
  );
}

export default StartBadge;
