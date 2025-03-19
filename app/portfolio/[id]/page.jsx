import Footer from '@/components/Footer';
import Header from '@/components/Header';
import RelatedProjects8 from '@/components/portfolio/relatedProjects/RelatedProjects8';
import Image from 'next/image';
import { brutalistMultipage } from '@/data/menu';
import { allPortfolios } from '@/data/portfolio';
import Hero from '@/components/portfolio/Hero';
import { background_colors } from '@/data/colors';
import Link from 'next/link';
export const metadata = {
  title: 'Project Details | Triple Pixels Agency',
  description:
    'Discover the details of our creative projects at Triple Pixels Agency. From social media campaigns and branding to web development and content production, see how we bring brands to life.',
};

export default async function PortfolioSinglePage(props) {
  const params = await props.params;
  const portfolioItem =
    allPortfolios.filter((elm) => elm.id == params.id)[0] || allPortfolios[0];
  return (
    <>
      <div className="theme-brutalist">
        <div className="page" id="top">
          <nav className="main-nav dark transparent stick-fixed wow-menubar">
            <Header links={brutalistMultipage} />
          </nav>
          <main id="main">
            <Hero portfolioItem={portfolioItem} />
            <>
              {/* Section */}
              <section className="page-section">
                <div className="container relative">
                  <div className="row mb-80 mb-sm-40">
                    {/* Project Details */}
                    <div className="col-md-6 mb-sm-40">
                      <h2 className="h3 font-alt mb-20">Project Details</h2>
                      <div className="row">
                        <div className="col-sm-4">
                          <b>Date:</b>
                        </div>
                        <div className="col-sm-8">
                          {portfolioItem.projectDetails.date}
                        </div>
                      </div>
                      <hr className="mb-20" />
                      <div className="row">
                        <div className="col-sm-4">
                          <b>Client:</b>
                        </div>
                        <div className="col-sm-8">
                          {portfolioItem.projectDetails.client}
                        </div>
                      </div>
                      <hr className="mb-20" />
                      <div className="row">
                        <div className="col-sm-4">
                          <b>Services:</b>
                        </div>
                        <div className="col-sm-8">
                          {portfolioItem.projectDetails.services}
                        </div>
                      </div>
                      <hr className="mb-20" />
                    </div>
                    {/* End Project Details */}
                    {/* Project Description */}
                    <div className="col-md-6">
                      <h2 className="h3 font-alt mb-20">Description</h2>
                      <p className="mb-0">
                        {portfolioItem.projectDetails.description}
                      </p>
                    </div>
                    {/* End Project Description */}
                  </div>
                  <div className="mb-80 mb-sm-40">
                    <div className="mb-n30">
                      {portfolioItem.projectDetails.additionalImages.map(
                        (img, index) => (
                          <div key={index}>
                            {/* Photo Item */}
                            <div key={index} className="mb-30 wow fadeInUp">
                              <Image
                                src={img.imgSrc}
                                alt="Image Description"
                                width={1700}
                                height={900}
                              />
                            </div>
                            {/* End Photo Item */}
                            {/* Photo Item */}
                            {/* <div className="mb-30 wow fadeInUp">
                              <Image
                                src="/assets/images/demo-brutalist/portfolio/project-single-2.jpg"
                                alt="Image Description"
                                width={1700}
                                height={900}
                              />
                            </div> */}
                            {/* End Photo Item */}
                            {/* Photo Item */}
                            {/* <div className="mb-30 wow fadeInUp">
                              <Image
                                src="/assets/images/demo-brutalist/portfolio/project-single-3.jpg"
                                alt="Image Description"
                                width={1700}
                                height={900}
                              />
                            </div> */}
                            ;{/* End Photo Item */}
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </section>
              {/* End Section */}
              {/* Divider */}
              <hr className="mt-0 mb-0" />
              {/* End Divider */}
            </>
            <section className="page-section">
              <RelatedProjects8 currentPortfolioId={parseInt(params.id)} />

              <div className="page-section" style={{ paddingBottom: 0 }}>
                <div className="container text-center">
                  <div className="row">
                    <div className="col-md-10 offset-md-1 col-lg-8 offset-lg-2">
                      <h2 className="section-title-medium font-alt text-outline-cont mt-20 mb-50 mb-md-30">
                        <span className="text-outline-2" aria-hidden="true">
                          Like what you see?
                        </span>
                        <span className="text-outline-1" aria-hidden="true">
                          Like what you see?
                        </span>
                        <span
                          style={{ color: background_colors }}
                          className="text-outline"
                        >
                          Like what you see?
                        </span>
                      </h2>

                      <p className="section-text mb-60 mb-md-40 mb-sm-30">
                        <span
                          className="section-title-inline"
                          style={{ backgroundColor: background_colors }}
                        >
                          WOW!
                        </span>{' '}
                        Are you impressed by my portfolio of creative works? If
                        so, I invite you to take the next step and get in touch
                        with me. By contacting me, you can benefit from a
                        complimentary online consultation tailored specifically
                        to your brand.
                      </p>

                      <div className="local-scroll">
                        <Link
                          href="/contact"
                          className="link-hover-anim underline align-middle"
                          data-link-animate="y"
                        >
                          <span className="link-strong link-strong-unhovered">
                            Start a Project
                          </span>
                          <span
                            className="link-strong link-strong-hovered"
                            aria-hidden="true"
                          >
                            Start a Project
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* <> */}
            {/* Divider */}
            {/* <hr className="mt-0 mb-0" /> */}
            {/* End Divider */}
            {/* Work Navigation */}
            {/* <div className="work-navigation clearfix">
                <Link href={`/main-portfolio-single-1/1`} className="work-prev">
                  <span>
                    <i className="icon-arrow-left2 size-14 align-middle" />
                    Previous
                  </span>
                </Link>
                <a href="#" className="work-all">
                  <span>
                    <i className="mi-close size-24 align-middle" /> All works
                  </span>
                </a>
                <Link href={`/main-portfolio-single-3/1`} className="work-next">
                  <span>
                    Next{' '}
                    <i className="icon-arrow-right2 size-14 align-middle" />
                  </span>
                </Link>
              </div>
            </> */}
          </main>
          <footer className="footer-1 bg-dark-1 light-content">
            <Footer />
          </footer>
        </div>
      </div>
    </>
  );
}
