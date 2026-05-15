import React, { useState } from "react";

function PrintFormData() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData({
      name: name,
      email: email,
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Form</h1>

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
        </div>

        <button type="submit">Submit</button>
      </form>

      {submittedData && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid gray",
          }}
        >
          <h2>Preview Panel</h2>

          <p>
            <strong>Name:</strong> {submittedData.name}
          </p>

          <p>
            <strong>Email:</strong> {submittedData.email}
          </p>
        </div>
      )}
    </div>
  );
}

export default PrintFormData;
