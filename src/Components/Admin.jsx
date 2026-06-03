import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Admin.css";

function Admin() {

  const navigate = useNavigate();

  // HANDLE LOGOUT
  const handleLogout = () => {

    // REMOVE ADMIN LOGIN DATA
    localStorage.removeItem("admin");

    // NAVIGATE TO HOME PAGE
    navigate("/");
  };

  return (

    <div className="admin-layout">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2>Smart Admin</h2>

        {/* LIBRARY */}
        <Link to="/admin/library">
          📚 Library
        </Link>

        {/* PET CARE */}
        <Link to="/admin/pet">
          🐶 Pet Care
        </Link>

        {/* FARMING */}
        <Link to="/admin/farm">
          🌾 Farming
        </Link>

        {/* FITNESS */}
        <Link to="/admin/fitness">
          💪 Fitness
        </Link>

        {/* EDUCATION */}
        <Link to="/admin/education">
          🎓 Education
        </Link>

        {/* LOGOUT */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">

        {/* HEADER */}
        <div className="dashboard-header">

          <h1>Smart Management Dashboard</h1>

          <p>
            Manage all modules professionally.
          </p>

        </div>

        {/* DASHBOARD CARDS */}
        <div className="dashboard-cards">

          {/* LIBRARY */}
          <Link
            to="/admin/library"
            className="card"
          >

            <div className="icon">📚</div>

            <h2>Library Module</h2>

            <p>
              Add books, delete books
              and manage requests.
            </p>

          </Link>

          {/* PET */}
          <Link
            to="/admin/pet"
            className="card"
          >

            <div className="icon">🐶</div>

            <h2>Pet Care</h2>

            <p>
              Manage pets professionally.
            </p>

          </Link>

          {/* FARM */}
          <Link
            to="/admin/farm"
            className="card"
          >

            <div className="icon">🌾</div>

            <h2>Smart Farming</h2>

            <p>
              Monitor farming data.
            </p>

          </Link>

          {/* FITNESS */}
          <Link
            to="/admin/fitness"
            className="card"
          >

            <div className="icon">💪</div>

            <h2>Fitness</h2>

            <p>
              Track health activities.
            </p>

          </Link>

          {/* EDUCATION */}
          <Link
            to="/admin/education"
            className="card"
          >

            <div className="icon">🎓</div>

            <h2>Education</h2>

            <p>
              Manage courses and quizzes.
            </p>

          </Link>

        </div>

      </div>

    </div>
  );
}

export default Admin;