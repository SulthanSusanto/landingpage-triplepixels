"use client";
import { useState } from "react";
import {
  CheckCircle,
  Gear,
  Cart,
  ArrowRight,
  ArrowLeft,
  Circle,
  CircleFill,
} from "react-bootstrap-icons";

const steps = [
  { label: "Start", icon: <CircleFill /> },
  { label: "Settings", icon: <Circle /> },
  { label: "Confirm", icon: <CheckCircle /> },
];

export default function BootstrapStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    product: "",
    setting: "",
    confirmation: false,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const goNext = () => {
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const goPrev = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="container">
      {/* Stepper */}
      <div className="d-flex justify-content-between align-items-center gap-4 flex-wrap position-relative">
        {steps.map((step, index) => {
          const isActive = index === activeStep;
          const isCompleted = index < activeStep;

          return (
            <div
              key={index}
              className={`d-flex flex-column align-items-center text-center ${
                isActive
                  ? "text-primary"
                  : isCompleted
                  ? "text-success"
                  : "text-muted"
              }`}
              style={{ minWidth: "100px", flex: 1 }}
            >
              <div
                className={`rounded-circle d-flex justify-content-center align-items-center mb-2 ${
                  isActive
                    ? "bg-primary"
                    : isCompleted
                    ? "bg-success"
                    : "bg-light"
                }`}
                style={{
                  width: "40px",
                  height: "40px",
                  color: "#fff",
                  fontSize: "20px",
                }}
              >
                {step.icon}
              </div>
              <span className="fw-semibold">{step.label}</span>
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <div className="mt-4 text-white">
        {activeStep === 0 && (
          <div className="d-flex flex-column align-items-center justify-content-center gap-1 w-100">
            {/* Email */}
            <input
              type="email"
              name="email"
              className="form-control rounded-3 mb-3"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
            />

            {/* First name & last name */}
            <div className="d-flex w-100 gap-3">
              <input
                type="text"
                name="firstName"
                className="form-control rounded-3"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleChange}
              />
              <input
                type="text"
                name="lastName"
                className="form-control rounded-3"
                placeholder="Last name"
                value={formData.lastName}
                onChange={handleChange}
              />
            </div>
          </div>
        )}

        {activeStep === 1 && (
          <div>
            <input
              type="text"
              name="setting"
              className="form-control"
              placeholder="Enter settings"
              value={formData.setting}
              onChange={handleChange}
            />
          </div>
        )}

        {activeStep === 2 && (
          <div>
            <input
              type="text"
              name="setting"
              className="form-control"
              placeholder="Enter settings"
              value={formData.setting}
              onChange={handleChange}
            />
          </div>
        )}
      </div>

      {/* Controller */}
      <div className="d-flex justify-content-start gap-3 mt-4">
        <button
          className="btn btn-outline-secondary"
          onClick={goPrev}
          disabled={activeStep === 0}
        >
          <ArrowLeft />
        </button>
        <button
          className="btn btn-primary"
          onClick={goNext}
          disabled={activeStep === steps.length - 1}
        >
          Next <ArrowRight />
        </button>
      </div>
    </div>
  );
}
