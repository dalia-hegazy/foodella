import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Nav.css";

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartItems] = useState(); // Example cart item count

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="restaurant-nav">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Foodella</h2>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <Link to="/home" className="nav-link">Home</Link>
          <Link to="/menu" className="nav-link">Menu</Link>
       
          <Link to="/reserve" className="nav-link">Reservations</Link>
        
          
          <div className="nav-icons">
            <Link to="/login" className="icon-link">
              <i className="fas fa-user"></i>
              <span>Login</span>
            </Link>
            <Link to="/register" className="icon-link">
              <i className="fas fa-user-plus"></i>
              <span>Register</span>
            </Link>
            <Link to="/cart" className="icon-link cart-icon">
              <i className="fas fa-shopping-cart"></i>
              <span>Cart</span>
              {cartItems > 0 && <span className="cart-badge">{cartItems}</span>}
            </Link>
          </div>
        </div>
        
        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
}