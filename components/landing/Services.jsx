import { background_colors } from "@/data/colors";
import { stepsData } from "@/data/steps";
import React from "react";

export default function Services({ steps = stepsData }) {
  return (
    <div className="row g-5">
      {steps.map((step, index) => (
        <div key={index} className="col-sm-6 col-lg-3">
          <h3 className="steps-1-title">
            <span
              style={{ backgroundColor: background_colors }}
              className="steps-1-number"
            >
              {step.number}
            </span>{" "}
            {step.title}
          </h3>
          <div className="steps-1-text">{step.text}</div>
        </div>
      ))}
    </div>
  );
}
