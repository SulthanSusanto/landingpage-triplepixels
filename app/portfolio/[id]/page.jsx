import AnimatedText from '@/components/common/AnimatedText';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import RelatedProject9 from '@/components/portfolio/relatedProjects/RelatedProject9';
import Image from 'next/image';
import { brutalistMultipage } from '@/data/menu';
import dynamic from 'next/dynamic';

import React from 'react';
import { allPortfolios } from '@/data/portfolio';
import ParallaxContainer from '@/components/common/ParallaxContainer';
export const metadata = {
  title:
    'Bold Portfolio Single || Resonance &mdash; One & Multi Page React Nextjs Creative Template',
  description:
    'Resonance &mdash; One & Multi Page React Nextjs Creative Template',
};

export default async function BoldPortfolioSinglePage(props) {
  const params = await props.params;
  const portfolioItem =
    allPortfolios.filter((elm) => elm.id == params.id)[0] || allPortfolios[0];

  return (
    <>
      <div className="theme-bold">
        <div className="page" id="top">
          <nav className="main-nav dark transparent stick-fixed wow-menubar">
            <Header links={brutalistMultipage} />
          </nav>
          <main id="main">
            <ParallaxContainer
              className="page-section bg-dark-alpha-30 parallax-5 light-content"
              style={{
                backgroundImage: `url(${portfolioItem.imgSrc})`,
              }}
              id="home"
            >
              <div className="container position-relative pt-sm-40">
                <div className="text-center">
                  <h1 className="hs-title-4 font-alt mb-0">
                    <span
                      className="wow charsAnimInLong-1"
                      data-splitting="chars"
                    >
                      <AnimatedText text={portfolioItem.title} />
                    </span>
                  </h1>
                </div>
              </div>
            </ParallaxContainer>
            <>
              {/* Section */}
              <section className="page-section">
                <div className="container position-relative">
                  <div className="row">
                    {/* Project Details */}
                    <div
                      className="col-md-4 mb-sm-40 wow fadeInUp"
                      data-wow-offset={0}
                    >
                      <div className="block-sticky">
                        <h2 className="h3 mb-20">Project Details</h2>
                        <hr className="mb-20" />
                        <div className="row small">
                          <div className="col-sm-4">
                            <b>Date:</b>
                          </div>
                          <div className="col-sm-8">
                            {portfolioItem.projectDetails.date}
                          </div>
                        </div>
                        <hr className="mb-20" />
                        <div className="row small">
                          <div className="col-sm-4">
                            <b>Client:</b>
                          </div>
                          <div className="col-sm-8">
                            {portfolioItem.projectDetails.client}
                          </div>
                        </div>

                        <hr className="mb-20" />
                        <div className="row small">
                          <div className="col-sm-4">
                            <b>Instagram:</b>
                          </div>
                          <div className="col-sm-8">
                            <a
                              href={portfolioItem.projectDetails.instagram_link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-primary"
                            >
                              {portfolioItem.projectDetails.instagram_name}
                            </a>
                          </div>
                        </div>

                        <hr className="mb-20" />
                        <div className="row small">
                          <div className="col-sm-4">
                            <b>Services:</b>
                          </div>
                          <div className="col-sm-8">
                            {portfolioItem.projectDetails.services}
                          </div>
                        </div>
                        <hr className="mb-20" />
                        <div className="small">
                          <div>
                            <b>Description:</b>
                          </div>
                          <div>{portfolioItem.description}</div>
                        </div>
                        <hr className="mb-20" />
                      </div>
                    </div>
                    {/* End Project Details */}
                    <div className="col-md-8">
                      <div className="mb-n30">
                        {/* Photo Item */}
                        {portfolioItem.projectDetails.additionalImages.map(
                          (img, index) => (
                            <div
                              key={index}
                              className="mb-30 wow fadeInUp"
                              data-wow-offset={0}
                            >
                              <Image
                                src={img.imgSrc}
                                alt="Image Description"
                                width={1200}
                                height={819}
                              />
                            </div>
                          ),
                        )}
                        {/* <div className="mb-30 wow fadeInUp" data-wow-offset={0}>
                          <Image
                            src="/assets/images/demo-bold/portfolio/2.jpg"
                            alt="Image Description"
                            width={1200}
                            height={819}
                          />
                        </div>
                        {/* End Photo Item */}
                        {/* Photo Item */}
                        {/* <div className="mb-30 wow fadeInUp">
                          <Image
                            src="/assets/images/demo-bold/portfolio/2.jpg"
                            alt="Image Description"
                            width={1200}
                            height={819}
                          />
                        </div> */}
                        {/* End Photo Item */}
                        {/* Photo Item */}
                        {/* <div className="mb-30 wow fadeInUp">
                          <Image
                            src="/assets/images/demo-bold/portfolio/2.jpg"
                            alt="Image Description"
                            width={1200}
                            height={819}
                          />
                        </div> */}
                        {/* End Photo Item */}
                        {/* Photo Item */}
                        {/* <div className="mb-30 wow fadeInUp">
                          <Image
                            src="/assets/images/demo-bold/portfolio/2.jpg"
                            alt="Image Description"
                            width={1200}
                            height={819}
                          /> */}
                        {/* </div>{' '} */}

                        {/* End Photo Item */}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              {/* End Section */}
              {/* Divider */}
              <hr className="black mt-0 mb-0" />
              {/* End Divider */}
            </>
            <section className="page-section">
              <RelatedProject9 />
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
