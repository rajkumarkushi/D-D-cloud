import React from "react";
import "./Technologies.css";
import {
  FaBrain,
  FaVrCardboard,
  FaRobot,
  FaCamera,
  FaCubes,
  FaProjectDiagram,
  FaMicrochip,
  FaNetworkWired,
} from "react-icons/fa";
// import devImage from "./developer-image.jpeg"; // ✅ put your uploaded image file here

const Technologies = () => {
  return (
    <section className="technologies-section">
      {/* ---- LEFT SIDE ---- */}
      <div className="tech-left">
        <h5 className="sub-heading">TECHNOLOGIES</h5>
        <h2 className="main-heading">
          We Create Designs and <br /> Leverage Technology
        </h2>

        <div className="tech-grid">
          <div className="tech-card">
            <span className="icon"><FaRobot /></span>
            <p className="title">Natural Language Processing</p>
          </div>

          <div className="tech-card">
            <span className="icon"><FaBrain /></span>
            <p className="title">Artificial Intelligence</p>
          </div>

          <div className="tech-card">
            <span className="icon"><FaVrCardboard /></span>
            <p className="title">Virtual Reality</p>
          </div>

          <div className="tech-card">
            <span className="icon"><FaProjectDiagram /></span>
            <p className="title">Augmented Reality</p>
          </div>

          <div className="tech-card">
            <span className="icon"><FaCubes /></span>
            <p className="title">Blockchain Architecture</p>
          </div>

          <div className="tech-card">
            <span className="icon"><FaCamera /></span>
            <p className="title">Image Processing</p>
          </div>

          <div className="tech-card">
            <span className="icon"><FaMicrochip /></span>
            <p className="title">Image Depth Detection</p>
          </div>

          <div className="tech-card">
            <span className="icon"><FaNetworkWired /></span>
            <p className="title">Internet of Things</p>
          </div>
        </div>
      </div>

      {/* ---- RIGHT SIDE ---- */}
      <div className="tech-right">
        {/* <img src={devImage} alt="Developer working with technology" /> */}
      </div>
    </section>
  );
};

export default Technologies;
