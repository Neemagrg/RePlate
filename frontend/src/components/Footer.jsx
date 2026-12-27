
import { Link } from "react-router-dom";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <Link to="/" className="footer-brand">
            <Leaf size={25} />
            <span>RePlate</span>
          </Link>

          <p>
            Making surplus food useful again by connecting donors
            with people and communities who need it.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/donations">Browse Food</Link>
          <Link to="/blog">Food Safety</Link>
          <Link to="/alternative-uses">Alternative Uses</Link>
        </div>

        <div className="footer-column">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/my-donations">My Donations</Link>
          <Link to="/my-requests">My Requests</Link>
        </div>

        <div className="footer-column footer-contact">
          <h3>Contact</h3>
          <p><Mail size={16} /> support@replate.com</p>
          <p><MapPin size={16} /> Nepal</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} RePlate. All rights reserved.</p>
        <p>Reducing waste, sharing resources.</p>
      </div>
    </footer>
  );
}

export default Footer;
