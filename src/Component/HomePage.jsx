

import { useState } from "react";
import "../Style/HomePage.css";
import { NavLink } from "react-router-dom";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark", !darkMode);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className={`navbar ${darkMode ? "dark" : ""}`}>
        {/* Logo */}
        <div className="logo">
          <img
            src="https://static.vecteezy.com/system/resources/previews/009/022/581/original/scm-logo-scm-letter-scm-letter-logo-design-initials-scm-logo-linked-with-circle-and-uppercase-monogram-logo-scm-typography-for-technology-business-and-real-estate-brand-vector.jpg"
            alt="Logo"
          />
          <span>SCM2.0</span>
        </div>

        <div className="menu-toggle" onClick={toggleMenu}>
          {menuOpen ? "✖" : "☰"}
        </div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li onClick={() => setMenuOpen(false)}>Home</li>
          <li onClick={() => setMenuOpen(false)}>About</li>
          <li onClick={() => setMenuOpen(false)}>Services</li>
          <li onClick={() => setMenuOpen(false)}>Contact</li>
        </ul>

        <div className="actions">
          <button className="dark-toggle" onClick={toggleDarkMode}>
            {darkMode ? "Light" : "Dark"}
          </button>
          <NavLink className="signup-btn" to="/login" onClick={() => setMenuOpen(false)}>
            Login
          </NavLink>
          <NavLink className="signup-btn" to="/signup" onClick={() => setMenuOpen(false)}>
            Signup
          </NavLink>
        </div>
      </nav>

      <section className="hero-section">
        <h1>Welcome to Contact Manager</h1>
        <p>Manage all your contacts effortlessly and securely in one place.</p>
        <button className="get-started-btn">Get Started</button>
      </section>

      <section className="features-section">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">👤</div>
            <h3>Easy Contact Management</h3>
            <p>
              Add, edit, and organize your contacts in a user-friendly interface.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Storage</h3>
            <p>
              Your data is protected with top-level encryption and security
              measures.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>24/7 Access</h3>
            <p>
              Access your contacts anytime, anywhere from any device.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
