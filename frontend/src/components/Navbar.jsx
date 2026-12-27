
import { Link, NavLink } from "react-router-dom";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">
            <Leaf size={25} />
          </span>
          <span>RePlate</span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <NavLink to="/donations" onClick={closeMenu}>Browse Food</NavLink>
          <NavLink to="/blog" onClick={closeMenu}>Food Safety</NavLink>
          <NavLink to="/alternative-uses" onClick={closeMenu}>
            Alternative Uses
          </NavLink>

          <div className="nav-buttons">
            <Link to="/login" className="login-btn" onClick={closeMenu}>
              Login
            </Link>
            <Link to="/register" className="register-btn" onClick={closeMenu}>
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
