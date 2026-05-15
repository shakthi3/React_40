import React, { useState } from "react";

function Validation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Email validation pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Check form validity
  const isFormValid = name.trim() !== "" && emailPattern.test(email);

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Form Submitted Successfully");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Validation Form</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Name:</label>
          <br />

          <input
            type="text"
            value={name}
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
          />

          {name.trim() === "" && (
            <p style={{ color: "red" }}>Name is required</p>
          )}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Email:</label>
          <br />

          <input
            type="email"
            value={email}
            placeholder="Enter your email"
            onChange={(e) => setEmail(e.target.value)}
          />

          {email !== "" && !emailPattern.test(email) && (
            <p style={{ color: "red" }}>Invalid email format</p>
          )}
        </div>

        <button type="submit" disabled={!isFormValid}>
          Submit
        </button>
      </form>
    </div>
  );
}

export default Validation;
