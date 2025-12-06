import React from "react";
import "./Services.css";

import heroImg from "../../assets/services-hero.jpg"; // Add your hero image
import mobileIcon from "../../assets/mobile.png";
import webIcon from "../../assets/web.png";
import iosIcon from "../../assets/ios.png";
import marketingIcon from "../../assets/marketing.png";
import devopsIcon from "../../assets/devops.png";
import ecommerceIcon from "../../assets/ecommerce.png";
import supportIcon from "../../assets/support.png";

const Services = () => {
  return (
    <div className="services-wrapper">

      {/* ⭐ HERO BANNER */}
      <section 
        className="services-hero"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="hero-content">
          <h1>Our Services</h1>
          <p>
            Delivering powerful, scalable and modern digital solutions to help 
            businesses grow faster.
          </p>
        </div>
      </section>

      {/* ⭐ MOBILE APP DEVELOPMENT SECTION */}
      <section className="services-section">

        <h2 className="services-title">Mobile App Development And Maintenance</h2>

        <div className="services-content-wrapper">

          {/* BLUE INFO BOX */}
          <div className="services-info-box">
            <p>
              We provide specialized application development services to help 
              improve your business processes. We design, develop, test and integrate 
              software across multiple platforms including mobile application 
              development.
            </p>

            <button className="readmore-btn">Read More →</button>
          </div>

          {/* GRID OF SERVICES */}
          <div className="services-grid">

            <div className="service-card">
              <img src={mobileIcon} alt="" />
              <h3>Android App Development</h3>
            </div>

            <div className="service-card">
              <img src={iosIcon} alt="" />
              <h3>iOS App Development</h3>
            </div>

            <div className="service-card">
              <img src={webIcon} alt="" />
              <h3>Web Application Development</h3>
            </div>

            <div className="service-card">
              <img src={ecommerceIcon} alt="" />
              <h3>Ecommerce App Development</h3>
            </div>

            <div className="service-card">
              <img src={devopsIcon} alt="" />
              <h3>DevOps Services</h3>
            </div>

            <div className="service-card">
              <img src={marketingIcon} alt="" />
              <h3>Digital Marketing Services</h3>
            </div>

            <div className="service-card">
              <img src={supportIcon} alt="" />
              <h3>App Support & Maintenance</h3>
            </div>

          </div>
        </div>

      </section>
    </div>
  );
};

export default Services;
