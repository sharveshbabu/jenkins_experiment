import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      
      <img
        src="/placementimage.jpg"
        alt="Placement"
        className="banner"
      />

      <h2>Placement Registration Form</h2>

      <form
        onSubmit={(e) => {
        e.preventDefault();
        alert("Registration Successful!");
        }}
      >
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />

        <input
          type="tel"
          placeholder="Phone Number"
          pattern="[0-9]{10}"
          title="Enter 10 digit phone number"
          required
        />

        <input type="text" placeholder="College Name" required />
        <input type="text" placeholder="Department" required />
        <input type="number" placeholder="Year of Passing" required />
        <input type="text" placeholder="Skills" required />
        <input type="text" placeholder="City" required />
        <input type="text" placeholder="State" required />
        <input type="url" placeholder="LinkedIn Profile URL" required />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
