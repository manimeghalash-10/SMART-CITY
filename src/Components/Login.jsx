import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {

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

  // LOGIN USER
  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    try {

      const response = await fetch(
        "http://localhost:8081/api/users/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      // IF LOGIN FAILS
      if (!response.ok) {

        const message = await response.text();

        throw new Error(message);

      }

      // GET USER DATA
      const data = await response.json();

      console.log("Login Success:", data);

      // SAVE USER IN LOCAL STORAGE
      localStorage.setItem(
        "currentUser",
        JSON.stringify(data)
      );

      localStorage.setItem(
        "userEmail",
        data.email
      );

      alert("Login Successful");

      // NAVIGATE TO DASHBOARD
      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      setError(error.message);

    }
  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          {/* ERROR */}
          {error && (
            <p className="error">
              {error}
            </p>
          )}

          {/* BUTTON */}
          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?{" "}

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;