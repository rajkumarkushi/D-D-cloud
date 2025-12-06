import React, { useState } from "react";
import "./Contact.css";
import logo from "../../assets/logo.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNumber: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Form submitted successfully!");
  };

  return (
    <div className="contact-container">

      <div className="form-section">
        <div className="form-header">
          <p className="connect-us-label">CONNECT US</p>
          <h1>Let's talk about your project!</h1>
        </div>

        <form onSubmit={handleSubmit} className="project-form">
          <input type="text" name="name" placeholder="Name" onChange={handleChange} required className="form-input" />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required className="form-input" />

          <div className="mobile-input-group">
            <span className="country-flag">🇮🇳 Mobile Number</span>
            <input type="tel" name="mobileNumber" onChange={handleChange} required className="form-input mobile-input" />
          </div>

          <textarea name="message" placeholder="Message" rows="4" onChange={handleChange} required className="form-input message-input"></textarea>

          <button type="submit" className="submit-button">SUBMIT</button>
        </form>

        <div className="graphic-stripes"></div>
      </div>

      <div className="info-section">
        <div className="image-wrapper">
          <img src={logo} alt="Contact" className="info-image" />
        </div>

        <div className="contact-card">
          <h2 className="let-s-talk-text">Let's TALK</h2>
          <p>+91 90632 08523 - IN</p>
          <div className="graphic-dots"></div>
        </div>
      </div>

    </div>
  );
};

export default Contact;
