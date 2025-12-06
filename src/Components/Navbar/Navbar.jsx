import React, { useState } from "react";
import { Link } from "react-router-dom"; 
import "./Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const toggleDropdown = (type) => {
    if (window.innerWidth <= 992) {
      setActiveDropdown(activeDropdown === type ? null : type);
    }
  };

  return (
    <nav className="tvisha-navbar">
      
      <div className="logo-container">
        <img src={logo} alt="Logo" className="site-logo" />
      </div>

      <div
        className={`menu-toggle ${menuOpen ? "active" : ""}`}
        onClick={toggleMenu}
      >
        <span></span><span></span><span></span>
      </div>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li><Link to="/">Home</Link></li>

        {/* SERVICES */}
        <li
          className={`dropdown ${activeDropdown === "services" ? "open" : ""}`}
          onClick={() => toggleDropdown("services")}
        >
          <Link to="/services" className="dropdown-toggle">
            Services 
          </Link>

          <ul
            className={`dropdown-menu services-menu ${
              activeDropdown === "services" ? "show" : ""
            }`}
          >
            <li><Link to="/services">Python Full Stack</Link></li>
            <li><Link to="/services">React Native</Link></li>
            <li><Link to="/services">Java Full Stack</Link></li>
            <li><Link to="/services">React.js</Link></li>
            <li><Link to="/services">Digital Marketing</Link></li>
            <li><Link to="/services">Salesforce</Link></li>
            <li><Link to="/services">Business Analysis</Link></li>
            <li><Link to="/services">Amazon Web Sites</Link></li>
            <li><Link to="/services">Google Cloud</Link></li>
            <li><Link to="/services">DevOps</Link></li>
            <li><Link to="/services">Data Sciences</Link></li>
            <li><Link to="/services">Cybersecurity</Link></li>
          </ul>
        </li>

        {/* SOLUTIONS */}
        <li
          className={`dropdown ${activeDropdown === "solutions" ? "open" : ""}`}
          onClick={() => toggleDropdown("solutions")}
        >
          <span className="dropdown-toggle">Solutions </span>

          <ul
            className={`dropdown-menu ${
              activeDropdown === "solutions" ? "show" : ""
            }`}
          >
            <li><Link to="/services">Web Solutions</Link></li>
            <li><Link to="/services">Mobile App Solutions</Link></li>
            <li><Link to="/services">Cloud Solutions</Link></li>
            <li><Link to="/services">AI & Automation</Link></li>
          </ul>
        </li>

        {/* COMPANY DROPDOWN → NEW */}
        <li
          className={`dropdown ${activeDropdown === "company" ? "open" : ""}`}
          onClick={() => toggleDropdown("company")}
        >
          <span className="dropdown-toggle">Company </span>

          <ul
            className={`dropdown-menu ${
              activeDropdown === "company" ? "show" : ""
            }`}
          >
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/careers">Careers</Link></li>
          </ul>
        </li>

        <li><Link to="/blogs">Blogs</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
        {/* <li><Link to="/profile">Profile</Link></li> */}
      </ul>
    </nav>
  );
};

export default Navbar;
