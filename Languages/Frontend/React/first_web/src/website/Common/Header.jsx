import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getLoggedInAdmin, getLoggedInUser, logoutUser } from '../../utils/auth'

function Header() {
  const navigate = useNavigate()
  const user = getLoggedInUser()
  const admin = getLoggedInAdmin()

  const handleUserLogout = () => {
    logoutUser()
    navigate('/ulogin', { replace: true })
  }

  return (
    <div>


      <div>
        {/* Topbar Start */}
        <div className="container-fluid bg-primary px-5 d-none d-lg-block">
          <div className="row gx-0 align-items-center">
            <div className="col-lg-4 text-center text-lg-start mb-lg-0">
              <div className="d-flex">
                <a href="#" className="text-muted me-4"><i className="fas fa-envelope text-secondary me-2" />Example@gmail.com</a>
                <a href="#" className="text-muted me-0"><i className="fas fa-phone-alt text-secondary me-2" />+01234567890</a>
              </div>
            </div>
            <div className="col-lg-3 row-cols-1 text-center mb-2 mb-lg-0">
              <div className="d-inline-flex align-items-center" style={{ height: 45 }}>
                <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="#"><i className="fab fa-twitter fw-normal text-secondary" /></a>
                <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="# "><i className="fab fa-facebook-f fw-normal text-secondary" /></a>
                <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="#"><i className="fab fa-linkedin-in fw-normal text-secondary" /></a>
                <a className="btn btn-sm btn-outline-light btn-square rounded-circle me-2" href="#"><i className="fab fa-instagram fw-normal text-secondary" /></a>
                <a className="btn btn-sm btn-outline-light btn-square rounded-circle" href="#"><i className="fab fa-youtube fw-normal text-secondary" /></a>
              </div>
            </div>
            <div className="col-lg-5 text-center text-lg-end">
              <div className="d-inline-flex align-items-center" style={{ height: 45 }}>
                <a href="#" className="text-muted me-2"> Help</a><small> / </small>
                <a href="#" className="text-muted mx-2"> Support</a><small> / </small>
                <Link to="/contact" className="text-muted mx-2"> Contact</Link><small> / </small>
                {user ? (
                  <>
                    <Link to="/user" className="text-muted mx-2"> {user.name}</Link>
                    <small> / </small>
                    <button
                      type="button"
                      onClick={handleUserLogout}
                      className="btn btn-link text-muted p-0 mx-2 text-decoration-none"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link to="/ulogin" className="text-muted mx-2"> User Login</Link>
                )}
                <small> / </small>
                <Link to={admin ? '/dash' : '/alogin'} className="text-muted ms-2">
                  {admin ? 'Admin Dashboard' : 'Admin Login'}
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* Topbar End */}
        {/* Navbar & Hero Start */}
        <div className="container-fluid nav-bar p-0">
          <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0">
            <Link to="/" className="navbar-brand p-0">
              <h1 className="display-5 text-secondary m-0"><img src="/img/brand-logo.png" className="img-fluid" alt="Travisa" />Travisa</h1>
              {/* <img src="/img/logo.png" alt="Logo"> */}
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
              <span className="fa fa-bars" />
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <div className="navbar-nav ms-auto py-0">
                <NavLink to="/" end className="nav-item nav-link">Home</NavLink>
                <NavLink to="/about" className="nav-item nav-link">About</NavLink>
                <NavLink to="/services" className="nav-item nav-link">Service</NavLink>
                <div className="nav-item dropdown">
                  <a href="#" className="nav-link" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}><span className="dropdown-toggle">Pages</span></a>
                  <div className="dropdown-menu m-0">
                    <NavLink to="/features" className="dropdown-item">Feature</NavLink>
                    <NavLink to="/countries" className="dropdown-item">Countries</NavLink>
                    <NavLink to="/testimonials" className="dropdown-item">Testimonial</NavLink>
                    <NavLink to="/training" className="dropdown-item">Training</NavLink>
                  </div>
                </div>
                <NavLink to="/contact" className="nav-item nav-link">Contact</NavLink>
                <div className="nav-item dropdown">
                  <a href="#" className="nav-link" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}><span className="dropdown-toggle">Login</span></a>
                  <div className="dropdown-menu m-0">
                    <NavLink to={user ? '/user' : '/ulogin'} className="dropdown-item">
                      {user ? `User (${user.name})` : 'User Login'}
                    </NavLink>
                    <NavLink to={admin ? '/dash' : '/alogin'} className="dropdown-item">
                      {admin ? `Admin (${admin.name})` : 'Admin Login'}
                    </NavLink>
                  </div>
                </div>
              </div>
              {user?.name && (
                <div className="d-flex align-items-center mb-3 mb-lg-0 me-3 gap-2">
                  <Link
                    to="/user"
                    className="badge bg-primary text-white rounded-pill py-2 px-3 text-decoration-none"
                  >
                    {user.name} login
                  </Link>
                  <button
                    type="button"
                    onClick={handleUserLogout}
                    className="btn btn-danger btn-sm rounded-pill px-3"
                  >
                    Logout
                  </button>
                </div>
              )}
              <button className="btn btn-primary btn-md-square border-secondary mb-3 mb-md-3 mb-lg-0 me-3" data-bs-toggle="modal" data-bs-target="#searchModal"><i className="fas fa-search" /></button>
              <Link to="/contact" className="btn btn-primary border-secondary rounded-pill py-2 px-4 px-lg-3 mb-3 mb-md-3 mb-lg-0">Get A Quote</Link>
            </div>
          </nav>
        </div>
        {/* Navbar & Hero End */}
      </div>


    </div>
  )
}

export default Header
