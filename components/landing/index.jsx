import React from 'react';

import Faq from './Faq';
import Experience from './Experience';
import Services from './Services';
import Portfolio from './Portfolio';
import Contact from './Contact';
// import NewsLetter from "./NewsLetter"
// import Blog from "./Blog"

import Link from 'next/link';
import Image from 'next/image';

import { qualities } from '@/data/features';
import { background_colors } from '@/data/colors';

export default function Home({ onePage = false, dark = false }) {
  return (
    <>
      {/* <section
        className={`page-section  scrollSpysection pt-0 pb-0 ${
          dark ? 'bg-dark-1 light-content' : ''
        } `}
        id="about"
      > */}
      <section
        className={`page-section  scrollSpysection  pb-0 ${
          dark ? 'bg-dark-1 light-content' : ''
        } `}
        id="about"
      >
        <div className="container">
          <div className="row">
            <div className="col-md-5 order-last order-md-first">
              <div className="overflow-hidden">
                <Image
                  width={800}
                  height={1095}
                  src="/assets/images/triple-pixels/about/section-2.jpg"
                  className="w-100 wow scaleOutIn"
                  alt="Image Description"
                />
              </div>
            </div>
            <div className="col-md-7 col-lg-6 offset-lg-1 d-flex align-items-center mb-sm-80">
              <div className="wow fadeInUp">
                <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
                  <span className="text-outline-2" aria-hidden="true">
                    About
                  </span>
                  <span className="text-outline-1 " aria-hidden="true">
                    About
                  </span>
                  <span
                    style={{ color: background_colors }}
                    className="text-outline"
                  >
                    About
                  </span>
                </h2>
                <p className="section-text mb-60 mb-md-40 mb-sm-30">
                  <span
                    style={{ backgroundColor: background_colors }}
                    className="section-title-inline"
                  >
                    Who?
                  </span>
                  Triple Pixels is the creative force behind brands that demand
                  attention. We craft bold identities, create scroll-stopping
                  content, and build high-performing websites that drive real
                  results. With strategic social media management, sleek web
                  development, and powerful branding, we turn businesses into
                  digital powerhouses. No fluff—just impact. Let’s dominate the
                  digital space.
                </p>
                <div className="local-scroll">
                  {onePage ? (
                    <a
                      href="#services"
                      className="link-hover-anim underline align-middle"
                      data-link-animate="y"
                    >
                      <span className="link-strong link-strong-unhovered">
                        Learn more{' '}
                        <span className="visually-hidden">about us</span>
                      </span>
                      <span
                        className="link-strong link-strong-hovered"
                        aria-hidden="true"
                      >
                        Learn more{' '}
                        <span className="visually-hidden">about us</span>
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={`/about`}
                      className="link-hover-anim underline align-middle"
                      data-link-animate="y"
                    >
                      <span className="link-strong link-strong-unhovered">
                        Learn more{' '}
                        <span className="visually-hidden">about us</span>
                      </span>
                      <span
                        className="link-strong link-strong-hovered"
                        aria-hidden="true"
                      >
                        Learn more{' '}
                        <span className="visually-hidden">about us</span>
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div
        className="page-section overflow-hidden"
        style={{ paddingBottom: '80px', paddingTop: '80px' }}
      >
        <Experience />
      </div>

      {/* new section */}

      <section
        className={`page-section  scrollSpysection  ${
          dark ? 'bg-dark-1 light-content' : ''
        } `}
        id="services"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-5 mb-md-80">
              <h2 className="section-title-medium font-alt text-outline-cont mt-50 mb-50 mb-md-30">
                <span className="text-outline-2">Services</span>
                <span className="text-outline-1">Services</span>
                <span
                  style={{ color: background_colors }}
                  className="text-outline"
                >
                  Services
                </span>
              </h2>
              <p className="section-text mb-60 mb-md-40 mb-sm-30">
                <span
                  style={{ backgroundColor: background_colors }}
                  className="section-title-inline"
                >
                  Why?
                </span>{' '}
                I use the power of design to solve complex problems and
                cultivate business solutions.
              </p>
              <div className="local-scroll">
                {onePage ? (
                  <>
                    {' '}
                    <a
                      href="#contact"
                      className="link-hover-anim underline align-middle"
                      data-link-animate="y"
                    >
                      <span className="link-strong link-strong-unhovered">
                        Request a quote
                      </span>
                      <span
                        className="link-strong link-strong-hovered"
                        aria-hidden="true"
                      >
                        Request a quote
                      </span>
                    </a>
                  </>
                ) : (
                  <>
                    <Link
                      href={`/contact`}
                      className="link-hover-anim underline align-middle"
                      data-link-animate="y"
                    >
                      <span className="link-strong link-strong-unhovered">
                        Request a quote
                      </span>
                      <span
                        className="link-strong link-strong-hovered"
                        aria-hidden="true"
                      >
                        Request a quote
                      </span>
                    </Link>
                  </>
                )}
              </div>
            </div>
            <div className="col-lg-7 col-xl-6 offset-xl-1">
              {/* Accordion */}
              <Faq />
              {/* End Accordion */}
            </div>
          </div>
          {/* Divider */}
          <div className="page-section">
            <hr
              className={`${
                dark ? 'white opacity-015' : 'black'
              } black mt-0 mb-0"`}
            />
          </div>
          {/* End Divider */}
          {/* Steps */}

          <Services />
          {/* End Steps */}
        </div>
      </section>

      <hr
        className={`${dark ? 'white opacity-015' : 'black'} black mt-0 mb-0"`}
      />
      {/* <section
        className={`page-section  scrollSpysection  ${
          dark ? 'bg-dark-1 light-content' : ''
        } `}
        id="services"
      >
        <div className="container position-relative pt-100 pt-md-70 pt-sm-50">
          <div className="row mb-80 mb-md-50">
            <div className="col-md-5">
              <h2 className="section-title-large font-alt uppercase mb-0 mb-sm-30">
                <span className="wow charsAnimInLong" data-splitting="chars">
                  <AnimatedText text="Services" />
                </span>
              </h2>
            </div>
            <div className="col-md-7">
              <p className="section-descr-large mb-0 wow fadeInUp">
                We use the{' '}
                <span className="mark-decoration-2">power of design</span> to
                solve complex problems and cultivate business solutions.
              </p>
            </div>
          </div>
          <Services />
        </div>
      </section> */}

      <section
        className={`page-section  scrollSpysection  ${
          dark ? 'bg-dark-1 light-content' : ''
        } `}
        id="portfolio"
        style={{ paddingBottom: 0 }}
      >
        <div className="container position-relative">
          <div className="row mb-100 mb-md-80 mb-sm-40">
            <div className="col-md-8 col-lg-9 mb-sm-30">
              {/* <h2 className="section-title-large font-alt uppercase mb-60 mb-md-50 mb-sm-30">
                <span className="wow charsAnimInLong" data-splitting="chars">
                  Selected Work
                </span>
                <span
                  className="section-title-image wow fadeIn"
                  data-wow-delay="0.6s"
                >
                  <Image
                    src="/assets/images/demo-brutalist/shape-1.svg"
                    width={35}
                    height={35}
                    alt=""
                  />
                </span>
              </h2> */}
              <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
                <span className="text-outline-2">Selected Works</span>
                <span className="text-outline-1">Selected Works</span>
                <span
                  style={{ color: background_colors }}
                  className="text-outline"
                >
                  Selected Works
                </span>
                {/* <span
                  className="section-title-image wow fadeIn"
                  data-wow-delay="0.6s"
                >
                  <Image
                    src="/assets/images/demo-brutalist/shape-1.svg"
                    width={35}
                    height={35}
                    alt=""
                  />
                </span> */}
              </h2>
              <p className="section-descr-large mb-0 wow fadeInUp">
                We believe in making{' '}
                <span className="mark-decoration-2">the best work</span>, and
                being the best to work with. We help brands &amp; businesses
                stand out in the changing digital landscape.
              </p>
            </div>
            <div className="col-md-4 col-lg-3 text-end pt-20 pt-md-10 pt-sm-0 local-scroll">
              {/* brutalist-portfolio */}
              {onePage ? (
                <>
                  <a
                    href="#contact"
                    className="link-hover-anim align-middle"
                    data-link-animate="y"
                  >
                    <span className="link-strong link-strong-unhovered">
                      Get in touch{' '}
                      <i
                        className="icon-arrow-right size-14"
                        aria-hidden="true"
                      ></i>
                    </span>
                    <span
                      className="link-strong link-strong-hovered"
                      aria-hidden="true"
                    >
                      Get in touch{' '}
                      <i
                        className="icon-arrow-right size-14"
                        aria-hidden="true"
                      ></i>
                    </span>
                  </a>
                </>
              ) : (
                <>
                  <Link
                    href="/portfolio"
                    className="link-hover-anim align-middle"
                    data-link-animate="y"
                  >
                    <span className="link-strong link-strong-unhovered">
                      See all works{' '}
                      <i
                        className="icon-arrow-right size-14"
                        aria-hidden="true"
                      ></i>
                    </span>
                    <span
                      className="link-strong link-strong-hovered"
                      aria-hidden="true"
                    >
                      See all works{' '}
                      <i
                        className="icon-arrow-right size-14"
                        aria-hidden="true"
                      ></i>
                    </span>
                  </Link>
                </>
              )}
            </div>
          </div>
          {/* Portfolio Grid */}
          <Portfolio />

          {/* End Portfolio Grid */}
        </div>
      </section>
      {/* <section
        className={`page-section   scrollSpysection  ${
          dark ? "bg-dark-2 light-content" : "bg-gray-light-2"
        } `}
        id='blog'
      >
        <Blog />
      </section> */}
      {/* <section
        className={`small-section   ${
          dark
            ? 'bg-dark-2 bg-dark-alpha-90 light-content'
            : 'bg-gray-light-2 bg-light-alpha-90 '
        } bg-scroll`}
        style={{
          backgroundImage:
            'url(/assets/images/demo-brutalist/section-bg-3.png)',
        }}
      > */}
      {/* <div
          className={
            dark ? 'section-gradient-top-dark' : 'section-gradient-top'
          }
        />
        <div className="position-absolute top-0 start-0 w-100">
          <div className="container"> */}
      {/* Horizontal Line */}
      <hr className="black" />
      {/* End Horizontal Line */}
      {/* </div>
        </div> */}
      {/* <NewsLetter />{" "} */}
      {/* </section> */}
      <section
        className={`page-section  scrollSpysection  ${
          dark ? 'bg-dark-1 light-content' : ''
        } `}
        id="contact"
      >
        <Contact />
      </section>
    </>
  );
}
