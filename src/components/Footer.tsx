import { JSX } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column">
          <div className="footer-logo">AIleana</div>
          <p
            style={{
              color: "var(--text-secondary)",
              marginBottom: "1.5rem",
              fontSize: "0.95rem",
            }}
          >
            Where social interaction becomes income. Powered by AIVA AI.
          </p>

          <div
            className="social-sharing"
            style={{ justifyContent: "flex-start" }}
          >
            <div className="social-share-btn" aria-label="Twitter">
              <FaTwitter />
            </div>
            <div className="social-share-btn" aria-label="Facebook">
              <FaFacebook />
            </div>
            <div className="social-share-btn" aria-label="LinkedIn">
              <FaLinkedin />
            </div>
            <div className="social-share-btn" aria-label="Instagram">
              <FaInstagram />
            </div>
          </div>
        </div>

        <div className="footer-column">
          <h4>Product</h4>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#faq">FAQ</a>
          <a href="#waitlist">Waitlist</a>
        </div>

        <div className="footer-column">
          <h4>Company</h4>
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Blog</a>
          <a href="#">Press</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-column">
          <h4>Legal</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
          <a href="#">GDPR Compliance</a>
        </div>

        <div className="footer-column">
          <h4>Resources</h4>
          <a href="#">Help Center</a>
          <a href="#">Community</a>
          <a href="#">Developers</a>
          <a href="#">Partners</a>
          <a href="#">Status</a>
        </div>
      </div>

      <div className="copyright">
        © {year} AIleana. All rights reserved.
        <br />
        <span style={{ fontSize: "0.75rem", opacity: 0.7 }} />
      </div>
    </footer>
  );
}
