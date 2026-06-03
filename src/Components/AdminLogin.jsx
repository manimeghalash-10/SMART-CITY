import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // HANDLE LOGIN
  const handleSubmit = (e) => {

    e.preventDefault();

    // STATIC ADMIN LOGIN
    if (
      formData.email === "admin@gmail.com" &&
      formData.password === "admin123"
    ) {

      localStorage.setItem("admin", "true");

      navigate("/admin");

    } else {

      setError("Invalid Admin Credentials");

    }

  };

  return (

    <div>

      {/* NAVBAR */}
      <nav className="navbar">

        <h2 className="logo">
          Smart System
        </h2>

        <div className="nav-links">

          <Link to="/">
            Home
          </Link>

          <Link to="/login">
            User Login
          </Link>

          <Link to="/register">
            Register
          </Link>

        </div>

      </nav>

      {/* LOGIN CONTAINER */}
      <div className="admin-login-container">

        <form
          className="admin-login-form"
          onSubmit={handleSubmit}
        >

          <h1>Admin Login</h1>

          {error && (
            <p className="error">
              {error}
            </p>
          )}

          <input
            type="email"
            name="email"
            placeholder="Enter Admin Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Login
          </button>

        </form>

      </div>

    </div>

  );
}

export default AdminLogin;