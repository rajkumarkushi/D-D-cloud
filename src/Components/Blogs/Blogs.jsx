import React from "react";
import "./Blogs.css";

import devImg from "../../assets/image1.png";
import uiuxImg from "../../assets/image2.png";
import teamImg from "../../assets/image3.png";

const Blogs = () => {
  return (
    <div className="blogs-wrapper">

      {/* ⭐ HERO SECTION */}
      <section className="blogs-hero">
        <h1>Blogs & Development Insights</h1>
        <p>
          Explore our latest updates, project insights, UI/UX improvements,
          and development stories from our team.
        </p>
      </section>

      {/* ⭐ BLOG CARDS SECTION */}
      <section className="blogs-section">

        <div className="blog-card">
          <img src={teamImg} alt="Development" />
          <h2>How We Build Modern Web Applications</h2>
          <p>
            Our development team uses React, Node.js, MongoDB, and cloud technologies
            to build scalable, secure, and modern applications. Here’s how we plan and deliver quality.
          </p>
          <button className="read-btn">Read More</button>
        </div>

        <div className="blog-card">
          <img src={devImg} alt="Design Process" />
          <h2>Our UI/UX Process for Better User Experience</h2>
          <p>
            From wireframes to final design, our UI/UX process ensures clarity, usability,
            and modern aesthetics to create world-class digital experiences.
          </p>
          <button className="read-btn">Read More</button>
        </div>

        <div className="blog-card">
          <img src={uiuxImg} alt="Team Work" />
          <h2>Behind the Scenes: Our Team at Work</h2>
          <p>
            Discover how our team collaborates, solves problems, and delivers solutions
            through smart planning, creativity, and teamwork excellence.
          </p>
          <button className="read-btn">Read More</button>
        </div>

      </section>
    </div>
  );
};

export default Blogs;
