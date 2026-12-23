import React, { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar";
import Registration from "./components/Registration";
import BookingForm from "./components/BookingForm";
import BookingDetails from "./components/BookingDetails";

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
};

export default function App() {
  const [page, setPage] = useState("home");
  const [users, setUsers] = useState(() => read("skybook_users", []));
  const [currentUser, setCurrentUser] = useState(() => read("skybook_currentUser", null));
  const [bookings, setBookings] = useState(() => read("skybook_bookings", []));
  const [notice, setNotice] = useState("");

  useEffect(() => localStorage.setItem("skybook_users", JSON.stringify(users)), [users]);
  useEffect(() => localStorage.setItem("skybook_currentUser", JSON.stringify(currentUser)), [currentUser]);
  useEffect(() => localStorage.setItem("skybook_bookings", JSON.stringify(bookings)), [bookings]);

  const myBookings = useMemo(
    () => bookings.filter(b => b.email === currentUser?.email),
    [bookings, currentUser]
  );

  function register(form) {
    const email = form.email.trim().toLowerCase();
    if (users.some(u => u.email.toLowerCase() === email)) {
      return { ok: false, message: "An account with this email already exists. Please sign in using the demo account selector or use another email." };
    }
    const user = { name: form.name.trim(), email, phone: form.phone.trim() };
    setUsers(old => [...old, user]);
    setCurrentUser(user);
    setNotice(`Welcome aboard, ${user.name.split(" ")[0]}! Your registration is complete.`);
    setPage("booking");
    return { ok: true };
  }

  function book(details) {
    if (!currentUser) {
      setNotice("Please register before booking a flight.");
      setPage("register");
      return;
    }
    const booking = {
      ...details,
      id: `SKY-${Date.now().toString().slice(-8)}`,
      name: currentUser.name,
      email: currentUser.email,
      createdAt: new Date().toISOString(),
      status: "Confirmed (Demo)"
    };
    setBookings(old => [booking, ...old]);
    setNotice("Your demo booking has been saved successfully.");
    setPage("details");
  }

  function signOut() {
    setCurrentUser(null);
    setNotice("You have been signed out.");
    setPage("home");
  }

  function cancelBooking(id) {
    setBookings(old => old.map(b => b.id === id ? { ...b, status: "Cancelled (Demo)" } : b));
    setNotice("Booking marked as cancelled in this demo.");
  }

  return (
    <div className="app-shell">
      <Navbar page={page} setPage={setPage} user={currentUser} onSignOut={signOut} />
      {notice && <div className="notice" role="status"><span>{notice}</span><button onClick={() => setNotice("")} aria-label="Dismiss">×</button></div>}
      {page === "home" && (
        <main>
          <section className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-dot" /> YOUR JOURNEY STARTS HERE</div>
              <h1>Make every<br /><em>journey</em> count.</h1>
              <p>Find your next destination, plan your trip, and keep all your flight details in one place.</p>
              <div className="hero-actions">
                <button className="primary-btn" onClick={() => setPage(currentUser ? "booking" : "register")}>Book a flight <span>→</span></button>
                <button className="text-btn" onClick={() => setPage("details")}>View my bookings</button>
              </div>
              <div className="hero-trust"><span>✦</span> Simple booking · Clear details · Easy access</div>
            </div>
            <div className="hero-art" aria-label="Airplane flying above clouds">
              <div className="sun-glow" />
              <div className="flight-path" />
              <div className="floating-tag"><span>✈</span><div><b>Your next adventure</b><small>is just a booking away</small></div></div>
              <div className="art-caption"><span>SKYBOOK</span><b>THE WORLD, OPEN.</b></div>
            </div>
          </section>
          <section className="feature-strip">
            <div><span className="feature-icon">⌕</span><div><b>Easy flight search</b><small>Enter your trip details in seconds</small></div></div>
            <div><span className="feature-icon">▤</span><div><b>All bookings together</b><small>See your saved trips anytime</small></div></div>
            <div><span className="feature-icon">✓</span><div><b>Simple management</b><small>Review or cancel demo bookings</small></div></div>
          </section>
          <section className="home-bottom">
            <div><span className="section-kicker">READY WHEN YOU ARE</span><h2>Where will you go next?</h2><p>Create your profile and start planning your journey.</p></div>
            <button className="outline-btn" onClick={() => setPage(currentUser ? "booking" : "register")}>Get started <span>↗</span></button>
          </section>
        </main>
      )}
      {page === "register" && <Registration onRegister={register} onBack={() => setPage("home")} />}
      {page === "booking" && (currentUser
        ? <BookingForm user={currentUser} onBook={book} onBack={() => setPage("home")} />
        : <Registration onRegister={register} onBack={() => setPage("home")} />)}
      {page === "details" && <BookingDetails bookings={myBookings} user={currentUser} onCancel={cancelBooking} onBook={() => setPage(currentUser ? "booking" : "register")} />}
      <footer><div className="footer-brand">✈ SKYBOOK</div><span>Demo airline booking website · No real flights are sold or reserved.</span><span>© {new Date().getFullYear()} SkyBook</span></footer>
    </div>
  );
}