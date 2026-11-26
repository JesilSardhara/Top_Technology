import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <>
      {/* Footer Start */}
      <div className="container-fluid footer py-5 wow fadeIn" data-wow-delay="0.2s">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-md-6 col-lg-6 col-xl-3">
              <div className="footer-item d-flex flex-column">
                <h4 className="text-secondary mb-4">Contact Info</h4>
                <a href="#!"><i className="fa fa-map-marker-alt me-2"></i> 123 Street, New York, USA</a>
                <a href="mailto:info@example.com"><i className="fas fa-envelope me-2"></i> info@example.com</a>
                <a href="tel:+01234567890"><i className="fas fa-phone me-2"></i> +012 345 67890</a>
                <a href="tel:+01234567890" className="mb-3"><i className="fas fa-print me-2"></i> +012 345 67890</a>
                <div className="d-flex align-items-center">
                  <i className="fas fa-share fa-2x text-secondary me-2"></i>
                  <a className="btn mx-1" href="#!"><i className="fab fa-facebook-f"></i></a>
                  <a className="btn mx-1" href="#!"><i className="fab fa-twitter"></i></a>
                  <a className="btn mx-1" href="#!"><i className="fab fa-instagram"></i></a>
                  <a className="btn mx-1" href="#!"><i className="fab fa-linkedin-in"></i></a>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-6 col-xl-3">
              <div className="footer-item d-flex flex-column">
                <h4 className="text-secondary mb-4">Opening Time</h4>
                <div className="mb-3">
                  <h6 className="text-muted mb-0">Mon - Friday:</h6>
                  <p className="text-white mb-0">09.00 am to 07.00 pm</p>
                </div>
                <div className="mb-3">
                  <h6 className="text-muted mb-0">Saturday:</h6>
                  <p className="text-white mb-0">10.00 am to 05.00 pm</p>
                </div>
                <div className="mb-3">
                  <h6 className="text-muted mb-0">Vacation:</h6>
                  <p className="text-white mb-0">All Sunday is our vacation</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-6 col-xl-3">
              <div className="footer-item d-flex flex-column">
                <h4 className="text-secondary mb-4">Our Services</h4>
                <Link to="/service"><i className="fas fa-angle-right me-2"></i> Business</Link>
                <Link to="/service"><i className="fas fa-angle-right me-2"></i> Evaluation</Link>
                <Link to="/service"><i className="fas fa-angle-right me-2"></i> Migrate</Link>
                <Link to="/service"><i className="fas fa-angle-right me-2"></i> Study</Link>
                <Link to="/service"><i className="fas fa-angle-right me-2"></i> Counselling</Link>
                <Link to="/service"><i className="fas fa-angle-right me-2"></i> Work / Career</Link>
              </div>
            </div>

            <div className="col-md-6 col-lg-6 col-xl-3">
              <div className="footer-item">
                <h4 className="text-secondary mb-4">Newsletter</h4>
                <p className="text-white mb-3">
                  Subscribe to get latest updates on visa, immigration, and global opportunities.
                </p>
                <div className="position-relative mx-auto rounded-pill">
                  <input className="form-control border-0 rounded-pill w-100 py-3 ps-4 pe-5" type="text" placeholder="Enter your email" />
                  <button type="button" className="btn btn-primary rounded-pill position-absolute top-0 end-0 py-2 mt-2 me-2">SignUp</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer End */}

      {/* Copyright Start */}
      <div className="container-fluid copyright py-4">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-md-6 text-center text-md-start mb-md-0">
              <span className="text-white">
                <Link className="border-bottom text-white" to="/">
                  <i className="fas fa-copyright text-light me-2"></i>Travisa
                </Link>, All right reserved.
              </span>
            </div>
            <div className="col-md-6 text-center text-md-end text-white">
              Designed & Converted to React
            </div>
          </div>
        </div>
      </div>
      {/* Copyright End */}
    </>
  );
}

export default Footer;