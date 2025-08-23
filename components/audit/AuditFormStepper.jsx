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
    <div className="d-flex flex-column align-items-center gap-3">
      <iframe
        src={process.env.NEXT_PUBLIC_CALENDLY_ORG_URL}
        width="100%"
        height="600"
        frameBorder="0"
        scrolling="no"
        style={{ borderRadius: "8px" }}
      ></iframe>
    </div>
  );
}
