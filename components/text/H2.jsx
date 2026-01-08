import { background_colors } from "@/data/colors";
import React from "react";

function H2({ title = "" }) {
  return (
    <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
      <span className="text-outline-2">{title}</span>
      <span className="text-outline-1">{title}</span>
      <span style={{ color: background_colors }} className="text-outline">
        {title}
      </span>
    </h2>
  );
}

export default H2;
