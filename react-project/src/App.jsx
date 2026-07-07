import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    role: "",
    message: "",
    agree: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  const isComplete =
    form.fullName &&
    form.email &&
    form.role &&
    form.message &&
    form.agree;

  return (
    <div className="container">
      <div className="card">
        <h2>Contact us</h2>

        <label>Full name</label>
        <input
          type="text"
          name="fullName"
          placeholder="Jordan Lee"
          value={form.fullName}
          onChange={handleChange}
        />

        <label>Email address</label>
        <input
          type="email"
          name="email"
          placeholder="jordan@example.com"
          value={form.email}
          onChange={handleChange}
        />

        <label>Your role</label>
        <input
          type="text"
          name="role"
          value={form.role}
          onChange={handleChange}
        />

        <div className="message-head">
          <label>Message</label>
          <small>{form.message.length}/200</small>
        </div>

        <textarea
          name="message"
          maxLength="200"
          placeholder="Tell us what's on your mind..."
          value={form.message}
          onChange={handleChange}
        ></textarea>

        <div className="check">
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />

          <span>
            I agree to the <a href="#">terms and conditions</a>
          </span>
        </div>

        <button disabled={!isComplete}>
          {isComplete
            ? "Submit"
            : "Fill in all fields to continue"}
        </button>
      </div>
    </div>
  );
}

export default App;