import React, { useState } from "react";
import "./App.css";

function App() {

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch API function
  async function fetchStudents() {

    setLoading(true);
    setError("");

    try {

      // Send GET request to API
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      // Check response
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      // Convert response into JSON
      const data = await response.json();

      // Store API data in state
      setStudents(data);

    }
    catch (err) {

      setError(err.message);

    }
    finally {

      setLoading(false);

    }

  }

  return (

    <div className="container">

      <h1>Student Details</h1>

      <button onClick={fetchStudents}>
        Fetch Students
      </button>

      {loading && <h3>Loading student details...</h3>}

      {error && <h3>{error}</h3>}

      <div className="student-list">

        {students.map((student) => (

          <div className="student-card" key={student.id}>

            <h3>Student ID: {student.id}</h3>

            <p>Name: {student.name}</p>

            <p>Email: {student.email}</p>

            <p>Username: {student.username}</p>

            <p>City: {student.address.city}</p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default App;