import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* Carousel Start */}
      <div className="carousel-header">
        <div id="carouselId" className="carousel slide" data-bs-ride="carousel">
          <ol className="carousel-indicators">
            <li data-bs-target="#carouselId" data-bs-slide-to="0" className="active"></li>
            <li data-bs-target="#carouselId" data-bs-slide-to="1"></li>
          </ol>
          <div className="carousel-inner" role="listbox">
            <div className="carousel-item active">
              <img src="/assets/img/carousel-1.jpg" className="img-fluid" alt="Immigration Slide 1" />
              <div className="carousel-caption">
                <div className="text-center p-4" style={{ maxWidth: '900px' }}>
                  <h4 className="text-white text-uppercase fw-bold mb-3 mb-md-4">Solution For All Type Of Visas</h4>
                  <h1 className="display-1 text-capitalize text-white mb-3 mb-md-4">Immigration Process Starts Here!</h1>
                  <p className="text-white mb-4 mb-md-5 fs-5">
                    We guide you through every step of your global visa and immigration journey with trusted expertise.
                  </p>
                  <Link className="btn btn-primary border-secondary rounded-pill text-white py-3 px-5" to="/about">
                    More Details
                  </Link>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/assets/img/carousel-2.jpg" className="img-fluid" alt="Immigration Slide 2" />
              <div className="carousel-caption">
                <div className="text-center p-4" style={{ maxWidth: '900px' }}>
                  <h5 className="text-white text-uppercase fw-bold mb-3 mb-md-4">Solution For All Type Of Visas</h5>
                  <h1 className="display-1 text-capitalize text-white mb-3 mb-md-4">Best Visa Immigration Services</h1>
                  <p className="text-white mb-4 mb-md-5 fs-5">
                    Fast, reliable, and transparent visa processing for study, business, and permanent residency.
                  </p>
                  <Link className="btn btn-primary border-secondary rounded-pill text-white py-3 px-5" to="/service">
                    Explore Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselId" data-bs-slide="prev">
            <span className="carousel-control-prev-icon bg-secondary" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselId" data-bs-slide="next">
            <span className="carousel-control-next-icon bg-secondary" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>
      {/* Carousel End */}

      {/* About Start */}
      <div className="container-fluid py-5">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-xl-5">
              <div className="bg-light rounded">
                <img src="/assets/img/about-2.png" className="img-fluid w-100" style={{ marginBottom: '-7px' }} alt="About Travisa" />
                <img src="/assets/img/about-3.jpg" className="img-fluid w-100 border-bottom border-5 border-primary" style={{ borderTopRightRadius: '300px', borderTopLeftRadius: '300px' }} alt="Immigration Consultants" />
              </div>
            </div>
            <div className="col-xl-7">
              <h5 className="sub-title pe-3">About the company</h5>
              <h1 className="display-5 mb-4">We’re Trusted Immigration Consultant Agency.</h1>
              <p className="mb-4">
                With years of experience in international visa consulting, we help students, professionals, and families achieve their dreams abroad smoothly.
              </p>
              <div className="row gy-4 align-items-center">
                <div className="col-12 col-sm-6 d-flex align-items-center">
                  <i className="fas fa-map-marked-alt fa-3x text-secondary"></i>
                  <h5 className="ms-4">Best Immigration Resources</h5>
                </div>
                <div className="col-12 col-sm-6 d-flex align-items-center">
                  <i className="fas fa-passport fa-3x text-secondary"></i>
                  <h5 className="ms-4">Return Visas Available</h5>
                </div>
                <div className="col-4 col-md-3">
                  <div className="bg-light text-center rounded p-3">
                    <div className="mb-2">
                      <i className="fas fa-ticket-alt fa-4x text-primary"></i>
                    </div>
                    <h1 className="display-5 fw-bold mb-2">34</h1>
                    <p className="text-muted mb-0">Years of Experience</p>
                  </div>
                </div>
                <div className="col-8 col-md-9">
                  <div className="mb-5">
                    <p className="text-primary h6 mb-3"><i className="fa fa-check-circle text-secondary me-2"></i> Offer 100 % Genuine Assistance</p>
                    <p className="text-primary h6 mb-3"><i className="fa fa-check-circle text-secondary me-2"></i> It’s Faster & Reliable Execution</p>
                    <p className="text-primary h6 mb-3"><i className="fa fa-check-circle text-secondary me-2"></i> Accurate & Expert Advice</p>
                  </div>
                  <div className="d-flex flex-wrap">
                    <div id="phone-tada" className="d-flex align-items-center justify-content-center me-4">
                      <a href="tel:+01234567890" className="position-relative">
                        <i className="fa fa-phone-alt text-primary fa-3x"></i>
                      </a>
                    </div>
                    <div className="d-flex flex-column justify-content-center">
                      <span className="text-primary">Have any questions?</span>
                      <span className="text-secondary fw-bold fs-5" style={{ letterSpacing: '2px' }}>Free: +0123 456 7890</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About End */}

      {/* અહીં તું index.html માંથી Services, Countries, Testimonial અને Offices ના sections JSX માં convert કરીને paste કરી શકે છે */}
    </>
  );
}

export default Home;