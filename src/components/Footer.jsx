import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <h2>
          Ready to start
          a conversation?
        </h2>

        <p>
          Let's build something remarkable together.
        </p>

        <div className="footer-contact">
          <a href="mailto:dan@s51agency.com">
            dan@s51agency.com
          </a>

          <span>
            +91 72999 29590
          </span>
        </div>

      </div>

      <div className="footer-middle">

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/capabilities">Capabilities</Link>
        <Link to="/work">Work</Link>
        <Link to="/insights">Insights</Link>
        <Link to="/contact">Contact</Link>

      </div>

      <div className="footer-bottom">
        © 2026 S51 Agency. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;