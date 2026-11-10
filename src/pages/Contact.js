import React, { useState } from "react";
import PageHeader from "../components/PageHeader";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value
    }));
    setError("");
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in all fields before sending.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="page">
      <PageHeader
        kicker="Contact"
        title="Have feedback or ideas?"
        subtitle="This form is front-end only, but it shows validation and interaction patterns for a real application."
      />

      <section className="section">
        <div className="card contact-card slide-fade">
          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label className="form-label" htmlFor="name">
                Name
              </label>
              <input
                className="form-input"
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="ex Name "
              />
            </div>

            <div className="form-row">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                className="form-input"
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
            </div>

            <div className="form-row">
              <label className="form-label" htmlFor="message">
                Message
              </label>
              <textarea
                className="form-textarea"
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Share your suggestions to improve CampusLife..."
              />
            </div>

            {error && <p className="form-error">{error}</p>}
            {submitted && !error && (
              <p className="form-success">
                Thanks for your message ! we will take your suggestions into consideration ...
              </p>
            )}

            <button type="submit" className="btn-primary btn-form">
              Send message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
