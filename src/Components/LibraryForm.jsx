import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LibraryForm.css";

function LibraryForm() {

  const navigate = useNavigate();

  // FORM STATE
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    author: "",
    date: "",
    status: "Pending",
  });

  // LOAD SELECTED BOOK
  useEffect(() => {

    const book =
      JSON.parse(localStorage.getItem("selectedBook"));

    const email =
      localStorage.getItem("userEmail");

    if (book) {

      setFormData((prev) => ({
        ...prev,
        title: book.title,
        author: book.author,
        email: email || "",
      }));

    }

  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:8081/api/library/request",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            studentName: formData.name,
            email: formData.email,
            title: formData.title,
            author: formData.author,
            requestDate: formData.date,
            status: "Pending",
          }),
        }
      );

      if (!response.ok) {

        throw new Error(
          "Request Submission Failed"
        );

      }

      const data = await response.json();

      console.log(data);

      alert(
        "Book Request Submitted Successfully ✅"
      );

      navigate("/library");

    } catch (error) {

      console.log(error);

      alert("Error while submitting request");
    }
  };

  return (

    <div className="libform-container">

      {/* TOP NAVIGATION */}
      <div className="top-nav">

        <button
          className="nav-btn"
          onClick={() => navigate("/library")}
        >
          ⬅ Library
        </button>

        <div className="page-indicator">
          Library Form <span>2</span> / 3
        </div>

        <button
          className="nav-btn"
          onClick={() => navigate("/dashboard")}
        >
          Dashboard ➜
        </button>

      </div>

      {/* TITLE */}
      <h1 className="libform-title">
        📖 Book Request Form
      </h1>

      {/* FORM */}
      <form
        className="libform-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          readOnly
        />

        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={formData.title}
          readOnly
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          readOnly
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Submit Request
        </button>

      </form>

    </div>
  );
}

export default LibraryForm;