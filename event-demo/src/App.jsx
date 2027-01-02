import React, { useState } from "react";
import "./App.css";

function App() {

  // Controlled component state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // onChange event
  function handleNameChange(event) {
    setName(event.target.value);
    setSubmitted(false);
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
    setSubmitted(false);
  }

  function handleCourseChange(event) {
    setCourse(event.target.value);
    setSubmitted(false);
  }

  // onClick event
  function handleClear() {
    setName("");
    setEmail("");
    setCourse("");
    setSubmitted(false);
  }

  // onSubmit event
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="container">

      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>

        <label>Student Name:</label>
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Enter your name"
          required
        />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="Enter your email"
          required
        />

        <label>Select Course:</label>
        <select
          value={course}
          onChange={handleCourseChange}
          required
        >
          <option value="">Select Course</option>
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>

        <button type="submit">
          Register
        </button>

        <button
          type="button"
          onClick={handleClear}
        >
          Clear
        </button>

      </form>

      {submitted && (
        <div className="result">
          <h2>Registration Successful!</h2>
          <p>Name: {name}</p>
          <p>Email: {email}</p>
          <p>Course: {course}</p>
        </div>
      )}

    </div>
  );
}

export default App;