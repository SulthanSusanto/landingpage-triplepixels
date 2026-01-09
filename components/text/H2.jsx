import { background_colors } from "@/data/colors";
import React from "react";

function H2({ children }) {
  return (
    <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
      <span className="text-outline-2">{children}</span>
      <span className="text-outline-1">{children}</span>
      <span style={{ color: background_colors }} className="text-outline">
        {children}
      </span>
    </h2>
  );
}

export default H2;
