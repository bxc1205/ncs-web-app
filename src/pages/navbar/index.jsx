import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./style.scss"; // optional: for styling
import { Box } from "@mui/material";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    setIsOpen(false);

    localStorage.clear();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="logo">REACT Learning App</div>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setIsOpen(false)}>
          Home
        </Link>
        <Link to="/about" onClick={() => setIsOpen(false)}>
          About
        </Link>
        <Link to="/services" onClick={() => setIsOpen(false)}>
          Services
        </Link>
        <Link to="/contact" onClick={() => setIsOpen(false)}>
          Contact
        </Link>
        <Link to="/login" onClick={handleLogout}>
          Logout
        </Link>
      </div>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>
    </nav>
  );
}

export default Navbar;
