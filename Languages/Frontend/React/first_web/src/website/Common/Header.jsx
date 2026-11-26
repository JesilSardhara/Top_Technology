import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Header() {
  return (
    <>
      {/* Topbar Start */}
      <div className="container-fluid bg-primary px-5 d-none d-lg-block">
        <div className="row gx-0 align-items-center">
          <div className="col-lg-5 text-center text-lg-start mb-lg-0">
            <div className="d-flex">
              <a href="mailto:info@example.com" className="text-muted me-4">
                <i className="fas fa-envelope text-secondary me-2"></i>Example@gmail.com
              </a>
              <a href="tel:+01234567890" className="text-muted me-0">
                <i className="fas fa-phone-alt text-secondary me-2"></i>+01234567890
              </a>
            </div>
          </div>
          <div className="col-lg-3 row-cols-1 text-center mb-2 mb-lg-0">
            <div className="d-inline-flex align-items-center" style={{ height: '45px' }}>
              <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="#!"><i className="fab fa-twitter fw-normal text-secondary"></i></a>
              <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="#!"><i className="fab fa-facebook-f fw-normal text-secondary"></i></a>
              <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="#!"><i className="fab fa-linkedin-in fw-normal text-secondary"></i></a>
              <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="#!"><i className="fab fa-instagram fw-normal text-secondary"></i></a>
              <a className="btn btn-sm btn-outline-light btn-square rounded-circle" href="#!"><i className="fab fa-youtube fw-normal text-secondary"></i></a>
            </div>
          </div>
          <div className="col-lg-4 text-center text-lg-end">
            <div className="d-inline-flex align-items-center" style={{ height: '45px' }}>
              <a href="#!" className="text-muted me-2"> Help</a><small> / </small>
              <a href="#!" className="text-muted mx-2"> Support</a><small> / </small>
              <Link to="/contact" className="text-muted ms-2"> Contact</Link>
            </div>
          </div>
        </div>
      </div>
      {/* Topbar End */}

      {/* Navbar & Hero Start */}
      <div className="container-fluid nav-bar p-0">
        <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0">
          <Link to="/" className="navbar-brand p-0">
            <h1 className="display-5 text-secondary m-0">
              <img src="/assets/img/brand-logo.png" className="img-fluid" alt="Travisa Logo" /> Travisa
            </h1>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span className="fa fa-bars"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0">
              <NavLink to="/" className="nav-item nav-link">Home</NavLink>
              <NavLink to="/about" className="nav-item nav-link">About</NavLink>
              <NavLink to="/service" className="nav-item nav-link">Service</NavLink>
              <div className="nav-item dropdown">
                <a href="#!" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
                <div className="dropdown-menu m-0">
                  <Link to="/office" className="dropdown-item">Our Office</Link>
                  <Link to="/testimonial" className="dropdown-item">Testimonial</Link>
                </div>
              </div>
              <NavLink to="/contact" className="nav-item nav-link">Contact</NavLink>
            </div>
            <Link to="/contact" className="btn btn-primary border-secondary rounded-pill py-2 px-4 px-lg-3 mb-3 mb-md-3 mb-lg-0">
              Get A Quote
            </Link>
          </div>
        </nav>
      </div>
      {/* Navbar & Hero End */}
    </>
  );
}

export default Header;