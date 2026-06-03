import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Admin.css";

function LibraryAdmin() {

  /* =========================
     BOOK STATE
  ========================== */

  const [books, setBooks] = useState([]);

  /* =========================
     REQUEST STATE
  ========================== */

  const [requests, setRequests] = useState([]);

  /* =========================
     FORM STATE
  ========================== */

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    category: "",
    quantity: "",
  });

  /* =========================
     LOAD BOOKS + REQUESTS
  ========================== */

  useEffect(() => {

    const storedBooks =
      JSON.parse(localStorage.getItem("books")) || [];

    const storedRequests =
      JSON.parse(localStorage.getItem("requests")) || [];

    setBooks(storedBooks);

    setRequests(storedRequests);

  }, []);

  /* =========================
     HANDLE INPUT
  ========================== */

  const handleChange = (e) => {

    setNewBook({
      ...newBook,
      [e.target.name]: e.target.value,
    });

  };

  /* =========================
     ADD BOOK
  ========================== */

  const addBook = () => {

    if (
      newBook.title === "" ||
      newBook.author === "" ||
      newBook.category === "" ||
      newBook.quantity === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    const book = {
      id: Date.now(),
      title: newBook.title,
      author: newBook.author,
      category: newBook.category,
      quantity: newBook.quantity,
      status: "Available",
    };

    const updatedBooks = [...books, book];

    setBooks(updatedBooks);

    localStorage.setItem(
      "books",
      JSON.stringify(updatedBooks)
    );

    setNewBook({
      title: "",
      author: "",
      category: "",
      quantity: "",
    });

    alert("Book Added Successfully");

  };

  /* =========================
     DELETE BOOK
  ========================== */

  const deleteBook = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (confirmDelete) {

      const updatedBooks = books.filter(
        (book) => book.id !== id
      );

      setBooks(updatedBooks);

      localStorage.setItem(
        "books",
        JSON.stringify(updatedBooks)
      );
    }
  };

  /* =========================
     APPROVE REQUEST
  ========================== */

  const approveRequest = (id) => {

    const updatedRequests = requests.map((request) => {

      if (request.id === id) {

        return {
          ...request,
          status: "Approved",
        };
      }

      return request;
    });

    setRequests(updatedRequests);

    localStorage.setItem(
      "requests",
      JSON.stringify(updatedRequests)
    );

  };

  /* =========================
     REJECT REQUEST
  ========================== */

  const rejectRequest = (id) => {

    const updatedRequests = requests.map((request) => {

      if (request.id === id) {

        return {
          ...request,
          status: "Rejected",
        };
      }

      return request;
    });

    setRequests(updatedRequests);

    localStorage.setItem(
      "requests",
      JSON.stringify(updatedRequests)
    );

  };

  return (
    <div className="library-page">

      {/* TOP HEADER */}
      <div className="top-header">

        <div>

          <h1>📚 Library Admin Panel</h1>

          <p>
            Add books, manage requests,
            approve or reject requests.
          </p>

        </div>

        <Link to="/admin" className="back-btn">
          ⬅ Dashboard
        </Link>

      </div>

      {/* STATS */}
      <div className="stats-grid">

        <div className="stats-card">
          <h2>{books.length}</h2>
          <p>Total Books</p>
        </div>

        <div className="stats-card">
          <h2>{requests.length}</h2>
          <p>Total Requests</p>
        </div>

        <div className="stats-card">

          <h2>
            {
              requests.filter(
                (request) =>
                  request.status === "Pending"
              ).length
            }
          </h2>

          <p>Pending Requests</p>

        </div>

      </div>

      {/* ADD BOOK */}
      <div className="section-card">

        <h2>Add New Book</h2>

        <div className="form-grid">

          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={newBook.title}
            onChange={handleChange}
          />

          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={newBook.author}
            onChange={handleChange}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={newBook.category}
            onChange={handleChange}
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={newBook.quantity}
            onChange={handleChange}
          />

          <button
            className="add-btn"
            onClick={addBook}
          >
            Add Book
          </button>

        </div>

      </div>

      {/* BOOK TABLE */}
      <div className="section-card">

        <h2>Available Books</h2>

        <table className="admin-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>Book</th>
              <th>Author</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {books.map((book) => (

              <tr key={book.id}>

                <td>{book.id}</td>

                <td>{book.title}</td>

                <td>{book.author}</td>

                <td>{book.category}</td>

                <td>{book.quantity}</td>

                <td>

                  <span className="available-status">
                    {book.status}
                  </span>

                </td>

                <td>

                  <button
                    className="delete-btn"
                    onClick={() => deleteBook(book.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* REQUEST TABLE */}
      <div className="section-card">

        <h2>Student Book Requests</h2>

        <table className="admin-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Book</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {requests.map((request, index) => (

              <tr key={index}>

                <td>{index + 1}</td>

                <td>{request.name}</td>

                <td>{request.title}</td>

                <td>{request.date}</td>

                <td>

                  <span
                    className={
                      request.status === "Approved"
                        ? "approved-status"
                        : request.status === "Rejected"
                        ? "rejected-status"
                        : "pending-status"
                    }
                  >
                    {request.status || "Pending"}
                  </span>

                </td>

                <td>

                  <button
                    className="approve-btn"
                    onClick={() =>
                      approveRequest(request.id)
                    }
                  >
                    Approve
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() =>
                      rejectRequest(request.id)
                    }
                  >
                    Reject
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default LibraryAdmin;