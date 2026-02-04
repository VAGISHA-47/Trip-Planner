import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">

            WanderWave
          </h3>
          <p className="footer-description">
            Your trusted partner for unforgettable travel experiences around the world.
            Explore, discover, and create memories that last a lifetime.
          </p>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-facebook-f">f</i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-twitter">𝕏</i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-instagram">📷</i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
              <i className="fab fa-linkedin-in">in</i>
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/packages">Travel Packages</Link></li>
            <li><Link to="/blogs">Our Blogs</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Popular Destinations</h4>
          <ul className="footer-links">
            <li><Link to="/packages">Switzerland</Link></li>
            <li><Link to="/packages">Japan</Link></li>
            <li><Link to="/packages">Italy</Link></li>
            <li><Link to="/packages">Iceland</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Contact Info</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-label">Address:</span>
              123 Travel Street, NY 10001
            </li>
            <li>
              <span className="contact-label">Phone:</span>
              +91 9399662271
            </li>
            <li>
              <span className="contact-label">Email:</span>
              info@travelpro.com
            </li>
            <li>
              <span className="contact-label">Hours:</span>
              Mon - Fri: 9AM - 6PM
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} WanderWave. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <span>|</span>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
