import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

function FitnessAdmin() {

  const [records, setRecords] = useState([]);

  /* LOAD ALL DATA */
  useEffect(() => {

    const storedData =
      JSON.parse(localStorage.getItem("fitnessData")) || [];

    if (!Array.isArray(storedData)) {
      localStorage.setItem(
        "fitnessData",
        JSON.stringify([])
      );

      setRecords([]);
      return;
    }

    setRecords(storedData);

  }, []);

  /* DELETE */
  const deleteRecord = (id) => {

    const updatedRecords = records.filter(
      (item) => item.id !== id
    );

    setRecords(updatedRecords);

    localStorage.setItem(
      "fitnessData",
      JSON.stringify(updatedRecords)
    );

    alert("Deleted Successfully");

  };

  return (

    <div className="library-page">

      {/* HEADER */}
      <div className="top-header">

        <div>

          <h1>💪 Fitness Admin Panel</h1>

          <p>
            Admin can monitor all users fitness records.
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

          <h2>{records.length}</h2>

          <p>Total Records</p>

        </div>

      </div>

      {/* TABLE */}
      <div className="section-card">

        <h2>Fitness Records</h2>

        <table className="admin-table">

          <thead>

            <tr>

              <th>ID</th>
              <th>User</th>
              <th>Steps</th>
              <th>Calories</th>
              <th>Sleep</th>
              <th>Water</th>
              <th>Protein</th>
              <th>Food</th>
              <th>Status</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {records.length > 0 ? (

              records.map((item, index) => (

                <tr key={item.id}>

                  <td>{index + 1}</td>

                  <td>{item.userEmail}</td>

                  <td>{item.steps}</td>

                  <td>{item.calories}</td>

                  <td>{item.sleep}</td>

                  <td>{item.water}</td>

                  <td>{item.protein}</td>

                  <td>{item.food}</td>

                  <td>

                    <span className="approved-status">
                      {item.status}
                    </span>

                  </td>

                  <td>

                    <button
                      className="delete-btn"
                      onClick={() => deleteRecord(item.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="10">
                  No Fitness Records
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default FitnessAdmin;