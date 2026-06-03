import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

function PetAdmin() {

  const [pets, setPets] = useState([]);

  /* LOAD PETS */
  useEffect(() => {

    const storedPets =
      JSON.parse(localStorage.getItem("pets")) || [];

    setPets(storedPets);

  }, []);

  /* DELETE PET */
  const deletePet = (id) => {

    const updatedPets = pets.filter(
      (pet) => pet.id !== id
    );

    setPets(updatedPets);

    localStorage.setItem(
      "pets",
      JSON.stringify(updatedPets)
    );

    alert("Pet Deleted Successfully");

  };

  return (

    <div className="library-page">

      {/* HEADER */}
      <div className="top-header">

        <div>

          <h1>🐶 Pet Care Management</h1>

          <p>
            Pets added by users will appear here.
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

          <h2>{pets.length}</h2>

          <p>Total Pets</p>

        </div>

      </div>

      {/* VIEW PETS */}
      <div className="section-card">

        <h2>All Pets</h2>

        <table className="admin-table">

          <thead>

            <tr>

              <th>ID</th>
              <th>User Email</th>
              <th>Name</th>
              <th>Breed</th>
              <th>Age</th>
              <th>Activity</th>
              <th>Food</th>
              <th>Movement</th>
              <th>Mood</th>
              <th>Health</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {pets.length > 0 ? (

              pets.map((pet, index) => (

                <tr key={pet.id}>

                  <td>{index + 1}</td>

                  <td>{pet.userEmail}</td>

                  <td>{pet.name}</td>

                  <td>{pet.breed}</td>

                  <td>{pet.age}</td>

                  <td>{pet.activity}</td>

                  <td>{pet.food}</td>

                  <td>{pet.movement}</td>

                  <td>{pet.mood}</td>

                  <td>

                    <span className="approved-status">
                      {pet.health}
                    </span>

                  </td>

                  <td>

                    <button
                      className="delete-btn"
                      onClick={() => deletePet(pet.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="11">
                  No Pets Added
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default PetAdmin;