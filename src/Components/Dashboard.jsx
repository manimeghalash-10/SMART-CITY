import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">

      {/* TOP NAV */}
      <div className="top-nav">

        <button
          className="nav-btn"
          onClick={() => navigate("/login")}
        >
          ⬅ Login page
        </button>

        <div className="page-indicator">
          Dashboard <span>1</span> / 3
        </div>

        <button
          className="nav-btn"
          onClick={() => navigate("/logout")}
        >
          Logout Page ➜
        </button>

      </div>

      {/* TITLE */}
      <h1>Smart Dashboard</h1>

      {/* CARDS */}
      <div className="card-container">

        <div className="card" onClick={() => navigate("/library")}>
          📚 Smart Library
        </div>

        <div className="card" onClick={() => navigate("/petcare")}>
          🐾 Smart Pet Care
        </div>

        <div className="card" onClick={() => navigate("/farm")}>
          🌾 Smart Farming
        </div>

        <div className="card" onClick={() => navigate("/fitness")}>
          💪 Smart Fitness & Health
        </div>

        <div className="card" onClick={() => navigate("/education")}>
          🎓 Smart Education Hub
        </div>

      </div>

    </div>
  );
}

export default Dashboard;