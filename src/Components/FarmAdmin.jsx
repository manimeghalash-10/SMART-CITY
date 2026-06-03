import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

function FarmAdmin() {

  const [farms, setFarms] = useState([]);

  /* LOAD FARMS */
  useEffect(() => {

    const data =
      JSON.parse(localStorage.getItem("farms"));

    const storedFarms =
      Array.isArray(data) ? data : [];

    setFarms(storedFarms);

  }, []);

  /* DELETE FARM */
  const deleteFarm = (id) => {

    const updatedFarms = farms.filter(
      (farm) => farm.id !== id
    );

    setFarms(updatedFarms);

    localStorage.setItem(
      "farms",
      JSON.stringify(updatedFarms)
    );

    alert("Farm Deleted");

  };

  return (

    <div className="library-page">

      {/* HEADER */}
      <div className="top-header">

        <div>

          <h1>🌾 Farm Admin Panel</h1>

          <p>
            View all farms added by users
          </p>

        </div>

        <Link
          to="/admin"
          className="back-btn"
        >
          ⬅ Dashboard
        </Link>

      </div>

      {/* STATS */}
      <div className="stats-grid">

        <div className="stats-card">

          <h2>{farms.length}</h2>

          <p>Total Farms</p>

        </div>

      </div>

      {/* TABLE */}
      <div className="section-card">

        <h2>All Farms</h2>

        <table className="admin-table">

          <thead>

            <tr>

              <th>ID</th>
              <th>User</th>
              <th>Farm ID</th>
              <th>Irrigation</th>
              <th>Water</th>
              <th>Temperature</th>
              <th>Rainfall</th>
              <th>Status</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {farms.length > 0 ? (

              farms.map((farm, index) => (

                <tr key={farm.id}>

                  <td>{index + 1}</td>

                  <td>{farm.userEmail}</td>

                  <td>{farm.farm_id}</td>

                  <td>{farm.irrigation_id}</td>

                  <td>{farm.water_level}%</td>

                  <td>{farm.temperature}°C</td>

                  <td>{farm.rainfall} mm</td>

                  <td>

                    <span className="approved-status">
                      {farm.status}
                    </span>

                  </td>

                  <td>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteFarm(farm.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="9">
                  No Farms Added
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default FarmAdmin;