import React from 'react';

export default function Navbar({ user, onLogout, onProfileClick }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container-fluid">
        <a className="navbar-brand" href="/dashboard">
          📋 Task Manager
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <span className="nav-link">Welcome, {user?.name}!</span>
            </li>
            <li className="nav-item">
              <button className="btn btn-outline-light btn-sm me-2" onClick={onProfileClick}>
                Profile
              </button>
            </li>
            <li className="nav-item">
              <button className="btn btn-danger btn-sm" onClick={onLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
