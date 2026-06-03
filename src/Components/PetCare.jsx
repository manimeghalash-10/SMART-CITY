import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./PetCare.css";

function PetCare() {

  const navigate = useNavigate();

  const userEmail =
    localStorage.getItem("userEmail");

  const [pets, setPets] = useState([]);

  const [form, setForm] = useState({
    name: "",
    breed: "",
    age: "",
    activity: "",
    food: "",
    movement: "",
    mood: ""
  });

  /* LOAD PETS */
  useEffect(() => {

    fetchPets();

  }, []);

  /* FETCH PETS */
  const fetchPets = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/pets"
      );

      const userPets = response.data.filter(
        (pet) => pet.userEmail === userEmail
      );

      setPets(userPets);

    } catch (error) {

      console.log(
        "Fetch Error:",
        error
      );

    }

  };

  /* HANDLE INPUT */
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  /* GET HEALTH STATUS */
  const getStatus = (pet) => {

    if (
      pet.activity === "Low" &&
      pet.food === "Low"
    ) {
      return "Critical";
    }

    if (
      pet.activity === "Low" ||
      pet.food === "Low"
    ) {
      return "Warning";
    }

    return "Healthy";

  };

  /* ADD PET */
  const handleAddPet = async (e) => {

    e.preventDefault();

    try {

      const newPet = {

        userEmail: userEmail,

        name: form.name,

        breed: form.breed,

        age: parseInt(form.age),

        activity: form.activity,

        food: form.food,

        movement: form.movement,

        mood: form.mood,

        health: getStatus(form)

      };

      const response = await axios.post(
        "http://localhost:8081/api/pets/add",
        newPet
      );

      setPets([
        ...pets,
        response.data
      ]);

      setForm({
        name: "",
        breed: "",
        age: "",
        activity: "",
        food: "",
        movement: "",
        mood: ""
      });

      alert("Pet Added Successfully ✅");

    } catch (error) {

      console.log(
        "Add Error:",
        error
      );

      alert(
        "Backend Not Connected"
      );

    }

  };

  return (

    <div className="pet-container">

      {/* TOP NAV */}
      <div className="top-nav">

        <button
          type="button"
          className="nav-btn"
          onClick={() => navigate("/dashboard")}
        >
          ⬅ Previous
        </button>

        <div className="page-indicator">
          Pet Care <span>1</span> / 3
        </div>

        <button
          type="button"
          className="nav-btn"
          onClick={() => navigate("/dashboard")}
        >
          Next ➜
        </button>

      </div>

      <h1 className="pet-title">
        🐾 My Pet Tracker
      </h1>

      {/* FORM */}
      <form
        className="pet-form"
        onSubmit={handleAddPet}
      >

        <input
          name="name"
          placeholder="Pet Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="breed"
          placeholder="Breed"
          value={form.breed}
          onChange={handleChange}
          required
        />

        <input
          name="age"
          placeholder="Age"
          type="number"
          value={form.age}
          onChange={handleChange}
          required
        />

        <select
          name="activity"
          value={form.activity}
          onChange={handleChange}
          required
        >
          <option value="">Activity</option>
          <option value="Low">Low</option>
          <option value="Normal">Normal</option>
          <option value="High">High</option>
        </select>

        <select
          name="food"
          value={form.food}
          onChange={handleChange}
          required
        >
          <option value="">Food</option>
          <option value="Low">Low</option>
          <option value="Normal">Normal</option>
          <option value="High">High</option>
        </select>

        <select
          name="movement"
          value={form.movement}
          onChange={handleChange}
          required
        >
          <option value="">Movement</option>
          <option value="Slow">Slow</option>
          <option value="Normal">Normal</option>
          <option value="Active">Active</option>
        </select>

        <select
          name="mood"
          value={form.mood}
          onChange={handleChange}
          required
        >
          <option value="">Mood</option>
          <option value="Lethargic">Lethargic</option>
          <option value="Normal">Normal</option>
          <option value="Happy">Happy</option>
        </select>

        <button type="submit">
          Add Pet
        </button>

      </form>

      {/* PET GRID */}
      <div className="pet-grid">

        {pets.map((pet) => (

          <div
            className="pet-card"
            key={pet.id}
          >

            <div className="pet-header">

              <h2>{pet.name}</h2>

              <span
                className={`status-badge ${pet.health.toLowerCase()}`}
              >
                {pet.health}
              </span>

            </div>

            <p>
              <b>Breed:</b> {pet.breed}
            </p>

            <p>
              <b>Age:</b> {pet.age}
            </p>

            <div className="pet-stats">

              <p>
                🐾 Activity: {pet.activity}
              </p>

              <p>
                🍖 Food: {pet.food}
              </p>

              <p>
                🚶 Movement: {pet.movement}
              </p>

              <p>
                😺 Mood: {pet.mood}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default PetCare;