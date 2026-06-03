import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./FarmMonitor.css";

function FarmMonitor() {

  const navigate = useNavigate();

  const userEmail =
    localStorage.getItem("userEmail");

  const [farms, setFarms] = useState([]);

  const [form, setForm] = useState({
    farm_id: "",
    irrigation_id: "",
    water_level: "",
    temperature: "",
    rainfall: ""
  });

  /* LOAD FARMS */
  useEffect(() => {

    fetchFarms();

  }, []);

  /* FETCH FARMS FROM MYSQL */
  const fetchFarms = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/farms"
      );

      const userFarms = response.data.filter(
        (farm) => farm.userEmail === userEmail
      );

      setFarms(userFarms);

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

  /* STATUS */
  const getStatus = (water, temp) => {

    const waterLevel = Number(water);

    const temperature = Number(temp);

    if (
      waterLevel < 20 ||
      temperature > 35
    ) {
      return "Critical";
    }

    if (
      waterLevel < 40 ||
      temperature > 30
    ) {
      return "Warning";
    }

    return "Normal";

  };

  /* ADD FARM */
  const addFarm = async () => {

    if (
      !form.farm_id ||
      !form.irrigation_id ||
      !form.water_level ||
      !form.temperature ||
      !form.rainfall
    ) {

      alert("Please fill all fields");
      return;

    }

    try {

      const status = getStatus(
        form.water_level,
        form.temperature
      );

      const newFarm = {

        userEmail: userEmail,

        farmId: form.farm_id,

        irrigationId: form.irrigation_id,

        waterLevel: parseFloat(
          form.water_level
        ),

        temperature: parseFloat(
          form.temperature
        ),

        rainfall: parseFloat(
          form.rainfall
        ),

        status: status

      };

      const response = await axios.post(
        "http://localhost:8081/api/farms/add",
        newFarm
      );

      setFarms([
        ...farms,
        response.data
      ]);

      alert("Farm Added Successfully ✅");

      /* RESET */
      setForm({
        farm_id: "",
        irrigation_id: "",
        water_level: "",
        temperature: "",
        rainfall: ""
      });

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

    <div className="farm-container">

      {/* TOP NAV */}
      <div className="top-nav">

        <button
          onClick={() => navigate("/dashboard")}
          className="nav-btn"
          type="button"
        >
          ⬅ Dashboard
        </button>

        <button
          className="nav-btn"
          type="button"
        >
          Farming
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="nav-btn"
          type="button"
        >
          Next ➡
        </button>

      </div>

      <h1>🌾 Smart Farming Monitor</h1>

      {/* FORM */}
      <div className="farm-form">

        <input
          type="text"
          name="farm_id"
          placeholder="Farm ID"
          value={form.farm_id}
          onChange={handleChange}
        />

        <input
          type="text"
          name="irrigation_id"
          placeholder="Irrigation ID"
          value={form.irrigation_id}
          onChange={handleChange}
        />

        <input
          type="number"
          name="water_level"
          placeholder="Water Level (%)"
          value={form.water_level}
          onChange={handleChange}
        />

        <input
          type="number"
          name="temperature"
          placeholder="Temperature (°C)"
          value={form.temperature}
          onChange={handleChange}
        />

        <input
          type="number"
          name="rainfall"
          placeholder="Rainfall (mm)"
          value={form.rainfall}
          onChange={handleChange}
        />

        <button
          className="add-btn"
          onClick={addFarm}
          type="button"
        >
          ➕ Add Farm
        </button>

      </div>

      {/* FARM CARDS */}
      <div className="farm-grid">

        {farms.map((farm) => (

          <div
            className="farm-card"
            key={farm.id}
          >

            <h3>{farm.farmId}</h3>

            <p>
              Irrigation ID:
              {" "}
              {farm.irrigationId}
            </p>

            <p>
              💧 Water:
              {" "}
              {farm.waterLevel}%
            </p>

            <p>
              🌡 Temperature:
              {" "}
              {farm.temperature}°C
            </p>

            <p>
              🌧 Rainfall:
              {" "}
              {farm.rainfall} mm
            </p>

            <p className={`status ${farm.status.toLowerCase()}`}>
              {farm.status}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default FarmMonitor;