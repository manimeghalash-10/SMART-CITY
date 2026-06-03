import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Library.css";

function Library() {

  const navigate = useNavigate();

  /* DEFAULT BOOKS */
  const defaultBooks = [
    {
      id: 1,
      title: "Java Programming",
      author: "James Gosling",
    },

    {
      id: 2,
      title: "React Basics",
      author: "Dan Abramov",
    },

    {
      id: 3,
      title: "Spring Boot Guide",
      author: "Rod Johnson",
    },

    {
      id: 4,
      title: "Python Essentials",
      author: "Guido van Rossum",
    },
  ];

  /* ALL BOOKS STATE */
  const [books, setBooks] = useState([]);

  /* LOAD BOOKS */
  useEffect(() => {

    /* GET ADMIN BOOKS */
    const adminBooks =
      JSON.parse(localStorage.getItem("books")) || [];

    /* MERGE BOOKS */
    const mergedBooks = [
      ...defaultBooks,
      ...adminBooks,
    ];

    setBooks(mergedBooks);

  }, []);

  /* REQUEST BOOK */
  const handleRequest = (book) => {

    
    
    navigate("/library-form");

  };

  return (
    <div className="lib-container">

      {/* TOP NAV */}
      <div className="top-nav">

        <button
          className="nav-btn"
          onClick={() => navigate("/dashboard")}
        >
          ⬅ Dashboard
        </button>

        <div className="page-indicator">
          Library <span>1</span> / 3
        </div>

        <button
          className="nav-btn"
          onClick={() => navigate("/library-form")}
        >
          LibraryForm ➜
        </button>

      </div>

      {/* TITLE */}
      <h1 className="lib-title">
        📚 Programming Library
      </h1>

      {/* BOOK GRID */}
      <div className="lib-grid">

        {books.map((book) => (

          <div
            className="lib-card"
            key={book.id}
          >

            <h2>{book.title}</h2>

            <p className="lib-author">
              👤 {book.author}
            </p>

            <button
              className="lib-btn"
              onClick={() => handleRequest(book)}
            >
              Request Book
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Library;