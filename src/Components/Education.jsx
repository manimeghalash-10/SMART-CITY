import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Education.css";

function Education() {

  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);

  const [activeIndex, setActiveIndex] = useState(0);

  const [quizIndex, setQuizIndex] = useState(0);

  const [score, setScore] = useState(0);

  const [activeQuiz, setActiveQuiz] = useState(false);

  const [showResult, setShowResult] = useState(false);

  // LOAD COURSES FROM BACKEND
  useEffect(() => {

    fetch(
      "http://localhost:8081/api/education/courses"
    )

      .then((response) => response.json())

      .then((data) => {

        const updatedCourses = data.map(
          (course) => ({

            ...course,

            quiz: [

              {
                question:
                  "What is the main topic of this course?",

                options: [
                  "Programming",
                  "Education",
                  "Technology"
                ],

                answer: 1
              },

              {
                question:
                  "Is learning important?",

                options: [
                  "Yes",
                  "No",
                  "Maybe"
                ],

                answer: 0
              }

            ]

          })
        );

        setCourses(updatedCourses);

      })

      .catch((error) => {

        console.error(
          "Error Fetching Courses:",
          error
        );

      });

  }, []);

  // NO COURSES
  if (courses.length === 0) {

    return (

      <div className="edu-container">

        <h1>No Courses Available</h1>

        <button
          onClick={() =>
            navigate("/dashboard")
          }
        >
          Back
        </button>

      </div>

    );

  }

  const activeCourse = courses[activeIndex];

  // START QUIZ
  const startQuiz = () => {

    setActiveQuiz(true);

    setQuizIndex(0);

    setScore(0);

    setShowResult(false);

  };

  // HANDLE ANSWER
  const handleAnswer = (selected) => {

    const currentQuestion =
      activeCourse.quiz[quizIndex];

    if (
      selected === currentQuestion.answer
    ) {

      setScore((prev) => prev + 1);

    }

    const next = quizIndex + 1;

    if (
      next < activeCourse.quiz.length
    ) {

      setQuizIndex(next);

    } else {

      finishQuiz();

    }

  };

  // FINISH QUIZ
  const finishQuiz = () => {

    setActiveQuiz(false);

    setShowResult(true);

  };

  // NEXT COURSE
  const nextCourse = () => {

    if (
      activeIndex + 1 < courses.length
    ) {

      setActiveIndex(activeIndex + 1);

      setActiveQuiz(false);

      setShowResult(false);

      setQuizIndex(0);

      setScore(0);

    }

  };

  // PREVIOUS COURSE
  const prevCourse = () => {

    if (activeIndex > 0) {

      setActiveIndex(activeIndex - 1);

      setActiveQuiz(false);

      setShowResult(false);

      setQuizIndex(0);

      setScore(0);

    }

  };

  return (

    <div className="edu-container">

      {/* TOP BAR */}
      <div className="edu-topbar">

        <button
          onClick={() =>
            navigate("/dashboard")
          }
        >
          ⬅ Dashboard
        </button>

        <h2>
          {activeCourse.name}
        </h2>

        <button
          onClick={nextCourse}
        >
          Next Course ➡
        </button>

      </div>

      <div className="edu-grid">

        {/* COURSE */}
        <div className="edu-card">

          <h2>
            {activeCourse.name}
          </h2>

          <p>
            {activeCourse.description}
          </p>

          <button
            onClick={startQuiz}
          >
            Start Quiz
          </button>

        </div>

        {/* QUIZ */}
        {activeQuiz && (

          <div className="edu-card">

            <h2>
              Q{quizIndex + 1}
            </h2>

            <p>
              {
                activeCourse.quiz[
                  quizIndex
                ].question
              }
            </p>

            {
              activeCourse.quiz[
                quizIndex
              ].options.map(
                (opt, i) => (

                  <button
                    key={i}
                    onClick={() =>
                      handleAnswer(i)
                    }
                  >
                    {opt}
                  </button>

                )
              )
            }

          </div>

        )}

        {/* RESULT */}
        {showResult && (

          <div className="edu-card">

            <h2>Result</h2>

            <p>
              Score:
              {" "}
              {score}
              {" / "}
              {
                activeCourse.quiz.length
              }
            </p>

          </div>

        )}

        {/* ANALYTICS */}
        <div className="edu-card">

          <h2>Analytics</h2>

          <p>
            Total Courses:
            {" "}
            {courses.length}
          </p>

          <button
            onClick={prevCourse}
          >
            ⬅ Previous
          </button>

        </div>

      </div>

    </div>

  );

}

export default Education;