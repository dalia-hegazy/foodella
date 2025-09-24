import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

       
        <div className="footer-section">
        <h2>Foodella</h2>
          <p className="footer-description">
            Your trusted partner for quality products and services.
          </p>
        </div>

      
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/support">Support</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

       
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>📍 123 Street zatoun, Cairo, Egypt</p>
          <p>📞 +20 1121139366</p>
          <p>📧 foodella@gmail.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} My Website. All rights reserved.</p>
      </div>
    </footer>
  )
}
