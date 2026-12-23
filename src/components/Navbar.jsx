import React from "react";
export default function Navbar({ page, setPage, user, onSignOut }) {
  return (
    <header className="navbar">
      <button className="brand" onClick={() => setPage("home")} aria-label="SkyBook home"><span className="brand-mark">✈</span><span>skybook<span className="brand-period">.</span></span></button>
      <nav>
        <button className={page === "home" ? "active" : ""} onClick={() => setPage("home")}>Home</button>
        <button className={page === "booking" ? "active" : ""} onClick={() => setPage(user ? "booking" : "register")}>Book a flight</button>
        <button className={page === "details" ? "active" : ""} onClick={() => setPage("details")}>My bookings</button>
      </nav>
      <div className="nav-account">
        {user ? <><span className="user-chip"><span className="avatar">{user.name.charAt(0).toUpperCase()}</span><span>{user.name.split(" ")[0]}</span></span><button className="nav-cta" onClick={onSignOut}>Sign out</button></> :
          <button className="nav-cta" onClick={() => setPage("register")}>Register <span>↗</span></button>}
      </div>
    </header>
  );
}