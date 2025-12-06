import React from "react";
import "./About.css";
import image3 from "../../assets/image3.png";
import image4 from "../../assets/image4.png";

const About = () => {
  return (
    <div className="about-container">

      {/* TOP FULL WIDTH IMAGE */}
      <img src={image3} alt="About Us" className="about-image" />

      {/* TITLE */}
      <h1 className="about-title">About Us</h1>

      {/* FULL SCREEN PARAGRAPH SECTION */}
      <div className="about-description">
        <p>
          D&D Cloud (DD Cloud Pvt Ltd) is an Indian software development and
          digital marketing company specializing in delivering custom, end-to-end
          IT solutions, especially for the healthcare sector. They use Java,
          HTML, Angular, React, and WordPress to build scalable web, iOS, and
          Android platforms including e-commerce, CRM, and ERP.
        </p>

        <p>
          Their expertise includes smart healthcare solutions such as a powerful
          Hospital Management System (HMS) designed to optimize hospital
          operations and enhance patient care. They also provide full digital
          marketing services (SEO, PPC, SMO) supported by cloud-based systems.
        </p>

        <p>
          D&D Cloud ensures strong automation, tight data privacy standards, and
          HIPAA compliance. Their goal is to be a long-term digital partner,
          enabling innovation, consistency, and sustainable business growth.
        </p>
      </div>

      {/* WHY CHOOSE US */}
      <div className="why-choose-wrapper">
        <div className="why-choose-container">

          {/* LEFT */}
          <div className="why-left">
            <h2 className="why-title">Why Choose Us</h2>

            <p><strong>Technology driven services:</strong> Our services represent modern technology execution.</p>
            <p><strong>High end security:</strong> Security is our priority to keep your business confidential.</p>
            <p><strong>Automation:</strong> Automated systems reduce delays and boost efficiency.</p>
            <p><strong>Mobility:</strong> Mobility accelerates digitization and business growth.</p>
            <p><strong>Customization:</strong> Tailor-made solutions for every business need.</p>
            <p><strong>Experience:</strong> Experience that sets us apart from the rest.</p>
          </div>

          {/* RIGHT */}
          <div className="why-right">
            <img src={image4} alt="Choose Us" className="why-image" />

            <div className="think-box">
              <div className="think-dots"></div>
              <h2 className="think-text">
                Think <b>BIG</b>
              </h2>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default About;
