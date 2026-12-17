
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo">
          Drive<span>Fleet</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/explore-cars">Explore Cars</NavLink>
          <a href="/#features">Why Choose Us</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="primary-btn">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
