import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import React from "react";
import Image from "next/image";
import { brutalistMultipage } from "@/data/menu";

export const metadata = {
  title: "Page Not Found || Triple Pixels - Web Design and Development",
  description: "The page you were looking for could not be found.",
};

export default function NotFound() {
  return (
    <>
      <div className="theme-brutalist">
        <div className="page" id="top">
          <nav className="main-nav dark transparent stick-fixed wow-menubar">
            <Header links={brutalistMultipage} />
          </nav>
          <main id="main">
            <section
              className="home-section bg-dark-1 bg-dark-alpha-60 light-content parallax-5"
              style={{
                backgroundImage:
                  "url(/assets/images/demo-brutalist/section-bg-1.png)",
              }}
              id="home"
            >
              <div className="container min-height-100vh d-flex align-items-center pt-100 pb-100 pt-sm-120 pb-sm-120">
                <div className="home-content">
                  <div className="row">
                    <div className="col-sm-10 offset-sm-1 col-md-8 offset-md-2 col-lg-6 offset-lg-3 text-center">
                      <div className="hs-wrap">
                        <div
                          className="mb-40 mb-sm-30 wow fadeInUp"
                          data-wow-delay=".2s"
                        >
                          <h1 className="hs-title-12 mb-40 mb-sm-30">404</h1>
                          <p className="mb-30">
                            If you feel this page should exist, let us know by
                            contacting us through:
                          </p>
                          <div className="contact-info mb-20">
                            <p className="mb-10">
                              <i
                                className="mi-email align-center"
                                style={{ marginRight: "10px" }}
                              ></i>
                              <Link
                                href="mailto:triplepixelsagency@gmail.com"
                                className="link-hover-anim"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                triplepixelsagency@gmail.com
                              </Link>
                            </p>
                            <p>
                              <i
                                className="mi-call align-center"
                                style={{ marginRight: "10px" }}
                              ></i>
                              <Link
                                href="https://wa.me/+6289772977873"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="link-hover-anim"
                              >
                                +62 897-7297-873
                              </Link>
                            </p>
                          </div>
                        </div>
                        <div
                          className="local-scroll wow fadeInUp"
                          data-wow-delay=".3s"
                        >
                          <Link
                            href="/"
                            className="btn btn-mod btn-w btn-round btn-medium btn-hover-anim"
                          >
                            <i className="mi-arrow-left size-24 align-center" />
                            <span>Back To Home Page</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <footer className="footer-1 bg-dark-1 light-content">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
