import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer mt-5 pt-4 pb-3">
      <div className="container">
        <div className="row gy-4">
          <div className="col-md-4">
            <div className="d-flex align-items-center mb-2">
              <span className="logo-drop me-2">🩸</span>
              <span className="fw-bold">BloodCare</span>
            </div>
            <p className="small mb-1">
              We target to make India blood sufficient as much as possible.
            </p>
            <p className="small mb-0">
              Our vision: no patient should lose their life because blood was
              not available on time.
            </p>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold">Navigation</h6>
            <ul className="list-unstyled small">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About us</Link>
              </li>
              <li>
                <Link to="/organize-camp">Organize a camp</Link>
              </li>
              <li>
                <Link to="/join-us">Join us</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/contact">Contact us</Link>
              </li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold">Contact</h6>
            <p className="small mb-1">BloodCare Foundation</p>
            <p className="small mb-1">Mumbai, Maharashtra, India</p>
            <p className="small mb-1">Email: contact@bloodcare.org</p>
            <p className="small mb-3">Helpline: +91-9876543210</p>
          </div>
        </div>

        <hr className="my-3" />
        <div className="d-flex justify-content-between small text-muted flex-wrap gap-2">
          <span>© {new Date().getFullYear()} BloodCare Foundation</span>
          <span>
            <Link to="/privacy" className="footer-link">
              Privacy
            </Link>
            &nbsp;&nbsp;&nbsp;
            <Link to="/terms" className="footer-link">
              Terms and Conditions
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
