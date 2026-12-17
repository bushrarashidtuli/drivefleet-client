
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link to="/" className="logo">
            Drive<span>Fleet</span>
          </Link>
          <p>
            Your journey starts here. Find the perfect car
            for every trip with DriveFleet.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/explore-cars">Explore Cars</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>Email: support@drivefleet.com</p>
          <p>Phone: +880 1234-567890</p>
          <p>Location: Bangladesh</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} DriveFleet. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
