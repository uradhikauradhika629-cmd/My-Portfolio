"use client";

import { useState } from "react";

export default function Contact() {
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    setMessage("Your form has been submitted successfully!");
    e.target.reset();
  }

  return (
    <main className="container">
      <h1 className="page-title">Contact Me</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            required
          />

          <label>Message</label>
          <textarea
            placeholder="Enter your message"
            required
          />

          <button className="btn" type="submit">
            Submit
          </button>

          <p>{message}</p>
        </form>

        <p>Email: your-email@gmail.com</p>
        <p>LinkedIn: Add your profile link</p>
        <p>GitHub: Add your profile link</p>
      </div>
    </main>
  );
}