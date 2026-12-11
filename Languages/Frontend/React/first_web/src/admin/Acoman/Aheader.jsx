import { Link, NavLink, useNavigate } from 'react-router-dom'
import { getLoggedInAdmin, logoutAdmin } from '../../utils/auth'

function Aheader() {
  const navigate = useNavigate()
  const admin = getLoggedInAdmin()

  const handleLogout = () => {
    logoutAdmin()
    navigate('/alogin', { replace: true })
  }

  return (
    <div>
           <div>
        {/* Navbar & Hero Start */}
        <div className="container-fluid nav-bar p-0">
          <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0">
            <Link to="/dash" className="navbar-brand p-0">
              <h1 className="display-5 text-secondary m-0">Dashboard</h1>
              {/* <img src="/img/logo.png" alt="Logo"> */}
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
              <span className="fa fa-bars" />
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
              <div className="navbar-nav ms-auto py-0">
                <NavLink to="/" end className="nav-item nav-link">Home</NavLink>
                <NavLink to="/dash" className="nav-item nav-link">Dashboard</NavLink>
                <NavLink to="/usersmanage" className="nav-item nav-link">Users</NavLink>
                <NavLink to="/about" className="nav-item nav-link">About</NavLink>
                <div className="nav-item dropdown">
                  <a href="#" className="nav-link" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}><span className="dropdown-toggle">Service Manage</span></a>
                  <div className="dropdown-menu m-0">
                    <NavLink to="/servicemange" className="dropdown-item">Manage</NavLink>
                    <NavLink to="/serviceadd" className="dropdown-item">Add Form</NavLink>
                  </div>
                </div>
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
              </div>
              {admin?.name && (
                <span className="badge bg-primary text-white rounded-pill py-2 px-3 me-3 mb-3 mb-lg-0">
                  {admin.name} login
                </span>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-danger rounded-pill py-2 px-4 mb-3 mb-md-3 mb-lg-0 me-3"
              >
                Logout
              </button>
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

export default Aheader
