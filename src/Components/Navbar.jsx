import React from "react";
import { Link } from "react-router-dom";
import "../Components/Navbar.css";

function Navbar() {

  return (
    <nav className="navbar">

      <h2 className="logo">
        SmartCity
      </h2>

      <ul className="nav-links">

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <a href="#about">About</a>
        </li>

        <li>
          <a href="#services">Services</a>
        </li>

        <li>
          <a href="#contact">Contact</a>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        {/* ADMIN LOGIN PAGE */}
        <li>
          <Link to="/admin-login">
            Admin
          </Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;