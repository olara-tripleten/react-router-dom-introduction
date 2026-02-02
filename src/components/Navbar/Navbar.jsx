import React from "react";
import "./Navbar.css";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  // React route dom provides a bunch of hooks with different Router Utilities
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <nav className="nav">
      <button onClick={() => navigate("/")} className="nav__home-button">
        <span>React Router Dom</span>
      </button>
      <ul className="nav__links">
        <li>
          <Link
            to="/"
            className={`nav__link ${location.pathname === "/" && "nav__link_active"}`}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            to="/about"
            className={`nav__link ${location.pathname === "/about" && "nav__link_active"}`}
          >
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
1;
