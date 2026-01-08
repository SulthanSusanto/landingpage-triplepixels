"use client";

import Link from "next/link";
import H2 from "../text/H2";
import StartBadge from "../text/StartBadge";

const contactItems = [
  {
    title: "triplepixelsagency@gmail.com",
    href: "mailto:triplepixelsagency@gmail.com",
  },
  {
    title: "+62 897-7297-873",
    href: "https://wa.me/+628977297873",
  },
];
function ContactButtons({ href = "", children }) {
  return (
    <div>
      <Link
        href={href}
        className="link-hover-anim align-middle"
        target="_blank"
        rel="noopener noreferrer"
        data-link-animate="y"
      >
        {children}
      </Link>
    </div>
  );
}
export default function Contact({ heading, description = "" }) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-lg-5 mb-md-70">
          <H2 title={heading} />
          <p className="section-text mb-60 mb-md-40 mb-sm-30">
            <StartBadge>How?</StartBadge> {description}
          </p>

          {contactItems.map((item) => {
            return (
              <ContactButtons key={item.title} href={item.href}>
                {item.title}
              </ContactButtons>
            );
          })}
        </div>
        <div className="col-lg-7 col-xl-6 offset-xl-1 pt-30 pt-md-0">
          {/* Contact Form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="form contact-form wow fadeInUp"
            id="contact_form"
          >
            {/* Name */}
            <div className="form-group d-block d-md-flex align-items-center custom-contact-form">
              <label htmlFor="name" className="mb-0 mb-sm-10 me-3">
                Your Name
              </label>
              <div className="flex-grow-1">
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="input-sm form-control underline text-md-center"
                  placeholder="Enter your name here"
                  pattern=".{3,100}"
                  required
                  aria-required="true"
                />
              </div>
            </div>
            {/* Email */}
            <div className="form-group d-block d-md-flex align-items-center custom-contact-form">
              <label htmlFor="email" className="mb-0 mb-sm-10 me-3">
                Email Address
              </label>
              <div className="flex-grow-1">
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="input-sm form-control underline text-md-center"
                  placeholder="Enter your email here"
                  pattern=".{5,100}"
                  required
                  aria-required="true"
                />
              </div>
            </div>
            {/* Message */}
            <div className="form-group custom-contact-form">
              <label htmlFor="message" className="mb-sm-10">
                What’s your question?
              </label>
              <textarea
                name="message"
                id="message"
                className="input-sm form-control underline"
                style={{ height: 120 }}
                placeholder="Enter your message here"
                defaultValue={""}
              />
            </div>
            <div className="row">
              <div className="col-sm-5">
                {/* Button */}
                <button
                  className={`submit_btn btn btn-mod btn-circle btn-white btn-ellipse`}
                  data-btn-animate="ellipse"
                  id="submit_btn"
                  aria-controls="result"
                >
                  <span className="btn-ellipse-inner">
                    <span className="btn-ellipse-unhovered">Send Message</span>
                    <span className="btn-ellipse-hovered" aria-hidden="true">
                      Send Message
                    </span>
                  </span>
                </button>
              </div>
              <div className="col-sm-7 d-flex align-items-center">
                {/* Inform Tip */}
                <div className="form-tip pt-30 pt-sm-20">
                  <i className="icon-info size-16" />
                  All the fields are required. By sending the form you agree to
                  the <a href="#">Terms &amp; Conditions</a> and{" "}
                  <a href="#">Privacy Policy</a>.
                </div>
              </div>
            </div>
            <div
              id="result"
              role="region"
              aria-live="polite"
              aria-atomic="true"
            />
          </form>
          {/* End Contact Form */}
        </div>
      </div>
    </div>
  );
}
