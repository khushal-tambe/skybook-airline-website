import React, { useState } from "react";

export default function Registration({ onRegister, onBack }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    setError("");
    const result = onRegister(form);
    if (!result.ok) setError(result.message);
  }

  return (
    <main className="form-page">
      <div className="form-intro"><span className="section-kicker">WELCOME ABOARD</span><h1>Your journey<br /><em>begins with you.</em></h1><p>Create your SkyBook profile to save and view your demo flight bookings.</p><div className="mini-route"><span>✈</span><div><b>One profile. Every journey.</b><small>Your trip details stay together in this browser.</small></div></div></div>
      <section className="form-card">
        <div className="card-top"><span className="step-label">01 / PROFILE</span><span className="card-symbol">✳</span></div>
        <h2>Create your account</h2><p className="muted">Enter your details below to get started.</p>
        <form onSubmit={submit}>
          <label>Full name<input name="name" value={form.name} onChange={update} placeholder="e.g. Alex Morgan" autoComplete="name" required minLength="2" /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" required /></label>
          <label>Phone number<input name="phone" type="tel" value={form.phone} onChange={update} placeholder="+91 98765 43210" autoComplete="tel" required /></label>
          <label>Password <span className="optional">DEMO ONLY</span><input name="password" type="password" value={form.password} onChange={update} placeholder="Create a password" autoComplete="new-password" required minLength="6" /></label>
          {error && <div className="error-msg">{error}</div>}
          <button className="primary-btn full-btn" type="submit">Create account <span>→</span></button>
        </form>
        <p className="privacy-note">Demo note: passwords are not stored. Registration details are saved locally in this browser.</p>
        <button className="back-link" onClick={onBack}>← Back to home</button>
      </section>
    </main>
  );
}