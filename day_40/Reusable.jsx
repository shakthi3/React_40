import React, { useState } from "react";

// Reusable TextInput Component
function TextInput(props) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>{props.label}</label>
      <br />

      <input
        type={props.type}
        value={props.value}
        placeholder={props.placeholder}
        onChange={props.onChange}
      />
    </div>
  );
}

function Reusable() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Name: ${name}\nEmail: ${email}\nPassword: ${password}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Reusable Input Form</h1>

      <form onSubmit={handleSubmit}>
        <TextInput
          label="Name:"
          type="text"
          value={name}
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />

        <TextInput
          label="Email:"
          type="email"
          value={email}
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextInput
          label="Password:"
          type="password"
          value={password}
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Reusable;
