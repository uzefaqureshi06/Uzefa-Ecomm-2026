import "./Footer.css";
import { FaInstagram, FaYoutube, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-col">
          <h2 className="footer-logo">📚 BookHub</h2>
          <p className="footer-text">
            A universe where stories, knowledge, and imagination come alive.
          </p>
        </div>

        {/* SOCIAL */}
        <div className="footer-col">
          <h3>Connect With Us</h3>
          <div className="social-links">
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* CONTACT */}
        <div className="footer-col">
          <h3>Contact</h3>
          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaEnvelope /> support@bookhub.com</p>
          <p>📍 Mumbai, India</p>
        </div>

        {/* MAP */}
        <div className="footer-col">
          <h3>Find Us</h3>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/India_location_map.svg/512px-India_location_map.svg.png"
            alt="Map"
            className="footer-map"
          />
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} BookHub. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
