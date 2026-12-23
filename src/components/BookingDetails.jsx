import React from "react";
export default function BookingDetails({ bookings, user, onCancel, onBook }) {
  return (
    <main className="details-page">
      <div className="page-heading"><div><span className="section-kicker">YOUR TRAVEL SPACE</span><h1>My <em>bookings.</em></h1><p>{user ? `Your saved demo reservations, ${user.name.split(" ")[0]}.` : "Register to create and view your bookings."}</p></div><div className="heading-plane">▤</div></div>
      <div className="details-toolbar"><div><b>{bookings.length} {bookings.length === 1 ? "booking" : "bookings"}</b><span> saved in this browser</span></div><button className="primary-btn" onClick={onBook}>New booking <span>＋</span></button></div>
      {!user ? <div className="empty-state"><div className="empty-icon">✈</div><h2>Your trips will appear here.</h2><p>Create a profile first, then book a demo flight to see your details.</p><button className="primary-btn" onClick={onBook}>Get started <span>→</span></button></div> :
       bookings.length === 0 ? <div className="empty-state"><div className="empty-icon">⌁</div><h2>No bookings yet.</h2><p>Your next adventure is waiting. Start by entering your flight details.</p><button className="primary-btn" onClick={onBook}>Book your first flight <span>→</span></button></div> :
       <div className="booking-list">{bookings.map(b => <article className="saved-booking" key={b.id}>
         <div className="saved-top"><div><span className="step-label">BOOKING REFERENCE</span><b className="booking-id">{b.id}</b></div><span className={`status ${b.status.startsWith("Cancelled") ? "cancelled" : ""}`}>● {b.status}</span></div>
         <div className="route-display"><div><small>FROM</small><b>{b.from}</b></div><div className="route-line"><span>✈</span></div><div><small>TO</small><b>{b.to}</b></div></div>
         <div className="booking-meta"><div><small>TRAVEL DATE</small><b>{new Date(`${b.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</b></div><div><small>PASSENGERS</small><b>{b.passengers}</b></div><div><small>CLASS</small><b>{b.travelClass}</b></div><div><small>BOOKED BY</small><b>{b.name}</b></div></div>
         <div className="saved-bottom"><span>{b.email}</span>{!b.status.startsWith("Cancelled") && <button className="cancel-btn" onClick={() => onCancel(b.id)}>Cancel demo booking</button>}</div>
       </article>)}</div>}
      <p className="booking-disclaimer">Demo reservations only. No real airline booking or ticket is created.</p>
    </main>
  );
}