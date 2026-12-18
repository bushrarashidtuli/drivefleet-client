
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>DriveFleet.</h3>
            <p>
              Making every journey easier with reliable,
              affordable, and convenient car rental services.
            </p>
          </div>

          <div>
            <h3>Quick Links</h3>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/explore-cars">Explore Cars</Link>
              <a href="/#features">About Us</a>
              <a href="/#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3>Contact</h3>
            <div className="footer-links">
              <a href="mailto:hello@drivefleet.com">
                hello@drivefleet.com
              </a>
              <a href="mailto:hello@drivefleet.com">
                Customer Support
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} DriveFleet. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
