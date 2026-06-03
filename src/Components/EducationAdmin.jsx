import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

function EducationAdmin() {

  const [courses, setCourses] = useState([]);

  // COURSE FORM
  const [form, setForm] = useState({
    name: "",
    description: ""
  });

  // QUIZ FORM
  const [quizForm, setQuizForm] = useState({
    question: "",
    option1: "",
    option2: "",
    option3: "",
    answer: 0
  });

  // LOAD COURSES FROM BACKEND
  useEffect(() => {

    loadCourses();

  }, []);

  // LOAD FUNCTION
  const loadCourses = () => {

    fetch(
      "http://localhost:8080/api/education/courses"
    )

      .then((response) => response.json())

      .then((data) => {

        setCourses(data);

      })

      .catch((error) => {

        console.error(
          "Error Loading Courses:",
          error
        );

      });

  };

  // COURSE INPUT
  const handleCourseChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  // QUIZ INPUT
  const handleQuizChange = (e) => {

    setQuizForm({
      ...quizForm,
      [e.target.name]: e.target.value
    });

  };

  // ADD COURSE
  const addCourse = () => {

    if (
      !form.name ||
      !form.description
    ) {

      alert("Fill all fields");

      return;

    }

    const newCourse = {

      name: form.name,

      description: form.description,

      completed: false

    };

    // SAVE COURSE TO MYSQL
    fetch(
      "http://localhost:8081/api/education/add-course",
      {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(newCourse)

      }
    )

      .then((response) => response.json())

      .then((savedCourse) => {

        // SAVE QUIZ
        const newQuiz = {

          courseId: savedCourse.id,

          question: quizForm.question,

          option1: quizForm.option1,

          option2: quizForm.option2,

          option3: quizForm.option3,

          answer: Number(quizForm.answer)

        };

        return fetch(
          "http://localhost:8081/api/education/add-quiz",
          {

            method: "POST",

            headers: {
              "Content-Type": "application/json"
            },

            body: JSON.stringify(newQuiz)

          }
        );

      })

      .then(() => {

        alert(
          "Course Added Successfully"
        );

        // RELOAD COURSES
        loadCourses();

        // RESET FORM
        setForm({
          name: "",
          description: ""
        });

        setQuizForm({
          question: "",
          option1: "",
          option2: "",
          option3: "",
          answer: 0
        });

      })

      .catch((error) => {

        console.error(
          "Error Adding Course:",
          error
        );

      });

  };

  return (

    <div className="education-admin-container">

      {/* HEADER */}
      <div className="education-header">

        <h1>
          🎓 Education Admin Panel
        </h1>

      </div>

      {/* FORM */}
      <div className="education-form-card">

        <h2>Add Course</h2>

        <div className="education-form-grid">

          <input
            type="text"
            name="name"
            placeholder="Course Name"
            value={form.name}
            onChange={handleCourseChange}
          />

          <input
            type="text"
            name="description"
            placeholder="Course Description"
            value={form.description}
            onChange={handleCourseChange}
          />

        </div>

        <h3>Add Quiz</h3>

        <div className="education-form-grid">

          <input
            type="text"
            name="question"
            placeholder="Question"
            value={quizForm.question}
            onChange={handleQuizChange}
          />

          <input
            type="text"
            name="option1"
            placeholder="Option 1"
            value={quizForm.option1}
            onChange={handleQuizChange}
          />

          <input
            type="text"
            name="option2"
            placeholder="Option 2"
            value={quizForm.option2}
            onChange={handleQuizChange}
          />

          <input
            type="text"
            name="option3"
            placeholder="Option 3"
            value={quizForm.option3}
            onChange={handleQuizChange}
          />

          <input
            type="number"
            name="answer"
            placeholder="Correct Answer Index (0/1/2)"
            value={quizForm.answer}
            onChange={handleQuizChange}
          />

        </div>

        <button
          className="education-btn"
          onClick={addCourse}
        >
          Add Course
        </button>

      </div>

      {/* COURSE LIST */}
      <div className="education-course-grid">

        {courses.map((course) => (

          <div
            className="education-course-card"
            key={course.id}
          >

            <h2>
              {course.name}
            </h2>

            <p>
              {course.description}
            </p>

            <p className="education-status">

              {
                course.completed
                  ? "✅ Completed"
                  : "⏳ Pending"
              }

            </p>

          </div>

        ))}

      </div>

      {/* BACK BUTTON */}
      <Link
        to="/dashboard"
        className="back-btn"
      >
        ⬅ Dashboard
      </Link>

    </div>

  );

}

export default EducationAdmin;