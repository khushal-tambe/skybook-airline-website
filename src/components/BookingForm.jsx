import React, { useState } from "react";

export default function BookingForm({ user, onBook, onBack }) {
  const today = new Date().toLocaleDateString("en-CA");
  const [form, setForm] = useState({ from: "", to: "", date: "", passengers: "1", travelClass: "Economy", tripType: "One way" });
  const [error, setError] = useState("");
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  function submit(e) {
    e.preventDefault();
    if (form.from.trim().toLowerCase() === form.to.trim().toLowerCase()) {
      setError("Departure and destination must be different."); return;
    }
    if (form.date < today) { setError("Please choose today or a future date."); return; }
    setError("");
    onBook({ ...form, passengers: Number(form.passengers), from: form.from.trim(), to: form.to.trim() });
  }

  return (
    <main className="booking-page">
      <div className="page-heading"><div><span className="section-kicker">PLAN YOUR TRIP</span><h1>Book your <em>flight.</em></h1><p>Hi {user.name.split(" ")[0]}, where would you like to go?</p></div><div className="heading-plane">✈</div></div>
      <section className="booking-panel">
        <div className="booking-panel-head"><div><span className="step-label">FLIGHT DETAILS</span><h2>Let's get you there.</h2></div><span className="round-icon">✈</span></div>
        <form onSubmit={submit}>
          <div className="trip-toggle">{["One way", "Round trip"].map(x => <button type="button" key={x} className={form.tripType === x ? "selected" : ""} onClick={() => setForm({ ...form, tripType: x })}>{x}</button>)}</div>
          <div className="field-grid">
            <label>FROM <span className="field-icon">⌖</span><input name="from" value={form.from} onChange={update} placeholder="Departure city" required /></label>
            <label>TO <span className="field-icon">⌖</span><input name="to" value={form.to} onChange={update} placeholder="Destination city" required /></label>
            <label>DEPARTURE DATE <input type="date" name="date" min={today} value={form.date} onChange={update} required /></label>
            <label>PASSENGERS <select name="passengers" value={form.passengers} onChange={update}>{[1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>{n} {n === 1 ? "Passenger" : "Passengers"}</option>)}</select></label>
            <label className="class-field">TRAVEL CLASS <select name="travelClass" value={form.travelClass} onChange={update}><option>Economy</option><option>Premium Economy</option><option>Business</option><option>First Class</option></select></label>
          </div>
          {error && <div className="error-msg">{error}</div>}
          <div className="booking-submit-row"><p><b>Almost there.</b><br /><span>Review your details before confirming.</span></p><button className="primary-btn" type="submit">Confirm booking <span>→</span></button></div>
        </form>
      </section>
      <div className="booking-disclaimer">✦ This is a student/demo project. It does not search airline schedules, process payments, or issue real tickets.</div>
      <button className="back-link" onClick={onBack}>← Back to home</button>
    </main>
  );
}