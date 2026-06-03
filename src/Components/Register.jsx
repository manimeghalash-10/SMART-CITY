import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // VALIDATION
  const validate = () => {

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Enter valid email";
    }

    if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    return newErrors;
  };

  // REGISTER USER
  const handleSubmit = async (e) => {

    e.preventDefault();

    const validationErrors = validate();

    // STOP IF VALIDATION FAILS
    if (Object.keys(validationErrors).length > 0) {

      setErrors(validationErrors);

      return;
    }

    try {

      const response = await fetch(
        "http://localhost:8081/api/users/register",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            ...formData,
            role: "USER",
          }),
        }
      );

      // HANDLE ERROR
      if (!response.ok) {

        throw new Error("Registration Failed");

      }

      const data = await response.json();

      console.log("Registered User:", data);

      alert("Registration Successful");

      // CLEAR FORM
      setFormData({
        name: "",
        email: "",
        password: "",
      });

      // NAVIGATE TO LOGIN
      navigate("/login");

    } catch (error) {

      console.log(error);

      alert("Error while registering");
    }
  };

  return (

    <div className="auth-container">

      <div className="auth-card">

        <h2>Register</h2>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.name && (
            <p className="error">
              {errors.name}
            </p>
          )}

          {/* EMAIL */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <p className="error">
              {errors.email}
            </p>
          )}

          {/* PASSWORD */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          {errors.password && (
            <p className="error">
              {errors.password}
            </p>
          )}

          {/* BUTTON */}
          <button type="submit">
            Register
          </button>

        </form>

        <p>
          Already have an account?{" "}

          <Link to="/login">
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;