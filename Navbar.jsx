import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top blood-navbar">
      <div className="container">
        {/* LOGO + NAME */}
        <Link to="/" className="navbar-brand d-flex align-items-center">
          <span className="logo-drop me-2">🩸</span>
          <span className="fw-bold">BloodCare</span>
        </Link>

        {/* HAMBURGER FOR MOBILE */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* NAV LINKS */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          {/* CENTER LINKS */}
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                ABOUT US
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/organize-camp" className="nav-link">
                ORGANIZE A CAMP
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/spread-awareness" className="nav-link">
                SPREAD AWARENESS
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/join-us" className="nav-link">
                JOIN US
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/blog" className="nav-link">
                BLOG
              </NavLink>
            </li>
          </ul>

          {/* RIGHT SIDE */}
          <div className="d-flex align-items-center gap-3">
            {user && (
              <span className="d-none d-md-inline small text-muted">
                <span className="me-1">👤</span>
                {user.name}
              </span>
            )}

            <NavLink to="/contact" className="nav-link d-none d-md-inline">
              CONTACT US
            </NavLink>

            <NavLink
              to="/support"
              className="btn btn-outline-dark rounded-pill px-3 py-1 d-none d-md-inline"
            >
              SUPPORT US
            </NavLink>

            {user ? (
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary ms-1"
                onClick={logout}
              >
                Logout
              </button>
            ) : (
              <NavLink
                to="/login"
                className="btn btn-sm btn-outline-secondary ms-1"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
