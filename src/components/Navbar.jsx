
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../services/authService";

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      await logoutUser();
      closeMenu();
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          Drive<span>Fleet</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/explore-cars" onClick={closeMenu}>Explore Cars</NavLink>
          <a href="/#features" onClick={closeMenu}>Why Choose Us</a>
          <a href="/#contact" onClick={closeMenu}>Contact</a>

          {user && (
            <>
              <NavLink to="/add-car" onClick={closeMenu}>Add Car</NavLink>
              <NavLink to="/my-added-cars" onClick={closeMenu}>My Added Cars</NavLink>
              <NavLink to="/my-bookings" onClick={closeMenu}>My Bookings</NavLink>
            </>
          )}

          <div className="mobile-actions">
            {user ? (
              <>
                <span className="user-name">
                  Hi, {user.displayName || user.email}
                </span>
                <button
                  type="button"
                  className="login-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="login-btn" onClick={closeMenu}>
                  Login
                </Link>
                <Link to="/register" className="primary-btn" onClick={closeMenu}>
                  Get Started
                </Link>
              </>
            )}
          </div>
        </nav>

        <div className="nav-actions desktop-actions">
          {user ? (
            <>
              <span className="user-name">
                Hi, {user.displayName || user.email}
              </span>
              <button
                type="button"
                className="login-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">Login</Link>
              <Link to="/register" className="primary-btn">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
