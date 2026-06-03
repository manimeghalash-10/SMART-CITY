import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Fitness.css";

function Fitness() {

  const navigate = useNavigate();

  const userEmail =
    localStorage.getItem("userEmail");

  const [records, setRecords] = useState([]);

  const [data, setData] = useState({
    steps: "",
    calories: "",
    sleep: "",
    water: "",
    protein: "",
    food: ""
  });

  /* LOAD FITNESS RECORDS */
  useEffect(() => {

    fetchFitness();

  }, []);

  /* FETCH FROM MYSQL */
  const fetchFitness = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/fitness"
      );

      const userRecords =
        response.data.filter(
          (item) =>
            item.userEmail === userEmail
        );

      setRecords(userRecords);

    } catch (error) {

      console.log(
        "Fetch Error:",
        error
      );

    }

  };

  /* HANDLE INPUT */
  const handleChange = (e) => {

    setData({
      ...data,
      [e.target.name]: e.target.value
    });

  };

  /* HEALTH STATUS */
  const getHealthStatus = (item) => {

    const steps =
      Number(item.steps);

    const sleep =
      Number(item.sleep);

    const water =
      Number(item.water);

    if (
      steps > 8000 &&
      sleep >= 7 &&
      water >= 2.5
    ) {

      return "Excellent";

    }

    if (
      steps > 5000 &&
      sleep >= 6
    ) {

      return "Good";

    }

    return "Needs Improvement";

  };

  /* ADD FITNESS */
  const addFitness = async () => {

    if (
      !data.steps ||
      !data.calories ||
      !data.sleep ||
      !data.water ||
      !data.protein ||
      !data.food
    ) {

      alert(
        "Please fill all fields"
      );

      return;

    }

    try {

      const newRecord = {

        userEmail: userEmail,

        steps: parseInt(data.steps),

        calories: parseInt(
          data.calories
        ),

        sleep: parseFloat(
          data.sleep
        ),

        water: parseFloat(
          data.water
        ),

        protein: parseFloat(
          data.protein
        ),

        food: data.food,

        status: getHealthStatus(data)

      };

      const response =
        await axios.post(
          "http://localhost:8081/api/fitness/add",
          newRecord
        );

      setRecords([
        ...records,
        response.data
      ]);

      setData({
        steps: "",
        calories: "",
        sleep: "",
        water: "",
        protein: "",
        food: ""
      });

      alert(
        "Fitness Data Added Successfully ✅"
      );

    } catch (error) {

      console.log(
        "Add Error:",
        error
      );

      alert(
        "Backend Connection Failed"
      );

    }

  };

  return (

    <div className="fitness-container">

      {/* NAV */}
      <div className="top-nav">

        <button
          className="nav-btn"
          onClick={() =>
            navigate("/dashboard")
          }
          type="button"
        >
          ⬅ Dashboard
        </button>

        <div className="page-indicator">
          Fitness Tracker
        </div>

        <button
          className="nav-btn"
          onClick={() =>
            navigate("/dashboard")
          }
          type="button"
        >
          Next ➡
        </button>

      </div>

      <h1 className="fitness-title">
        Fitness & Health Tracker
      </h1>

      {/* FORM */}
      <div className="fitness-form">

        <input
          name="steps"
          placeholder="Steps"
          value={data.steps}
          onChange={handleChange}
        />

        <input
          name="calories"
          placeholder="Calories"
          value={data.calories}
          onChange={handleChange}
        />

        <input
          name="sleep"
          placeholder="Sleep Hours"
          value={data.sleep}
          onChange={handleChange}
        />

        <input
          name="water"
          placeholder="Water Intake"
          value={data.water}
          onChange={handleChange}
        />

        <input
          name="protein"
          placeholder="Protein"
          value={data.protein}
          onChange={handleChange}
        />

        <input
          name="food"
          placeholder="Food Intake"
          value={data.food}
          onChange={handleChange}
        />

        <button
          className="add-btn"
          onClick={addFitness}
          type="button"
        >
          Add Fitness
        </button>

      </div>

      {/* USER RECORDS */}
      <div className="fitness-grid">

        {records.map((item) => (

          <div
            className="fitness-card"
            key={item.id}
          >

            <h2>
              {item.userEmail}
            </h2>

            <p>
              <b>Steps:</b>
              {" "}
              {item.steps}
            </p>

            <p>
              <b>Calories:</b>
              {" "}
              {item.calories}
            </p>

            <p>
              <b>Sleep:</b>
              {" "}
              {item.sleep} hrs
            </p>

            <p>
              <b>Water:</b>
              {" "}
              {item.water} L
            </p>

            <p>
              <b>Protein:</b>
              {" "}
              {item.protein} g
            </p>

            <p>
              <b>Food:</b>
              {" "}
              {item.food}
            </p>

            <p>
              <b>Status:</b>
              {" "}
              {item.status}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Fitness;