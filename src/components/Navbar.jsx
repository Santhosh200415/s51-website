import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setMobileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const closeMenu = () => {
    setMobileMenu(false);
  };

  return (
    <nav className="navbar" ref={navRef}>
      
      {/* Logo */}
      <Link to="/" className="logo">
        <img src={logo} alt="Logo" className="logo-img" />
      </Link>

      {/* Hamburger */}
      <button
        className="menu-toggle"
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        ☰
      </button>

      {/* Menu */}
      <ul className={`nav-links ${mobileMenu ? "active" : ""}`}>
        <li>
          <Link to="/about" onClick={closeMenu}>
            About
          </Link>
        </li>

        <li>
          <Link to="/capabilities" onClick={closeMenu}>
            Capabilities
          </Link>
        </li>

        <li>
          <Link to="/work" onClick={closeMenu}>
            Work
          </Link>
        </li>

        <li>
          <Link to="/insights" onClick={closeMenu}>
            Insights
          </Link>
        </li>

        <li>
          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>
        </li>

        <li className="mobile-cta">
          <Link to="/contact" onClick={closeMenu}>
            Start a Conversation
          </Link>
        </li>
      </ul>

      {/* Desktop Button */}
      <Link to="/contact" className="desktop-btn">
        <button className="cta-btn">
          Start a Conversation
        </button>
      </Link>

    </nav>
  );
}

export default Navbar;