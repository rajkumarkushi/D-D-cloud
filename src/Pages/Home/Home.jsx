import React, { useState } from "react";
import "./Home.css";
import "./HomeServices.css"; 
import { FaMobileAlt, FaLaptopCode, FaBullhorn, FaCloud, FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [activeImage, setActiveImage] = useState(
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
  );

  const services = [
    {
      name: "Mobile App Development",
      icon: <FaMobileAlt size={28} color="#FF8A00" />,
      img: "https://images.unsplash.com/photo-1551650975-87deedd944c3"
    },
    {
      name: "Web App Development",
      icon: <FaLaptopCode size={28} color="#FF8A00" />,
      img: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980"
    },
    {
      name: "DevOps Services",
      icon: <FaCloud size={28} color="#FF8A00" />,
      img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2"
    },
    {
      name: "Digital Marketing Services",
      icon: <FaBullhorn size={28} color="#FF8A00" />,
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085"
    },
    {
      name: "E-Commerce Development",
      icon: <FaShoppingCart size={28} color="#FF8A00" />,
      img: "https://images.unsplash.com/photo-1542744095-291d1f67b221"
    }
  ];

  return (
    <div className="home-page">

      {/* ----------------------------------------------------
            HERO SECTION - CAROUSEL
      ---------------------------------------------------- */}
      <section className="hero-section">
        <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">

          <div className="carousel-indicators">
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
          </div>

          <div className="carousel-inner">

            <div className="carousel-item active">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c" className="d-block w-100 hero-img" />
              <div className="carousel-caption d-none d-md-block">
                <div className="hero-caption-box">
                  <h2>{`Science & art of app development at work for you`}</h2>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692" className="d-block w-100 hero-img" />
              <div className="carousel-caption d-none d-md-block">
                <div className="hero-caption-box">
                  <h2>Transforming Ideas Into Reality</h2>
                </div>
              </div>
            </div>

            <div className="carousel-item">
              <img src="https://images.unsplash.com/photo-1527689368864-3a821dbccc34" className="d-block w-100 hero-img" />
              <div className="carousel-caption d-none d-md-block">
                <div className="hero-caption-box">
                  <h2>Building Smart & Scalable Apps</h2>
                </div>
              </div>
            </div>

          </div>

          <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>

        </div>
      </section>

      {/* ----------------------------------------------------
            NEW PREMIUM HOME SERVICES SECTION
      ---------------------------------------------------- */}
      <section className="home-services-section container mb-5">

        <div className="row align-items-center">

          {/* LEFT SERVICES LIST */}
          <div className="col-md-6 left-services">
            <h2 className="service-title">Our Services</h2>

            {services.map((service, i) => (
              <div
                key={i}
                className="service-item"
                onMouseEnter={() => setActiveImage(service.img)}
              >
                {service.icon}
                <span>{service.name}</span>
              </div>
            ))}

            <button 
              className="learn-btn mt-3" 
              onClick={() => navigate("/services")}
            >
              View All Services →
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="col-md-6 right-image">
            <img src={activeImage} alt="service-preview" />
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
            YEARS OF SUCCESS SECTION
      ---------------------------------------------------- */}
      <section className="success-section container my-5">
        <div className="success-wrapper">

          <div className="success-left">
            <div className="dots-pattern-small"></div>

            <h1 className="success-number">9</h1>
            <p className="success-text">YEARS OF SUCCESS</p>

            <div className="success-arrow">
              <span>→</span>
            </div>
          </div>

          <div className="success-right">
            <img
              src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c"
              alt="Success"
            />
          </div>

        </div>
      </section>

      {/* ----------------------------------------------------
            TECHNOLOGY SECTION
      ---------------------------------------------------- */}
      <section className="tech-section py-5">
        <div className="container">
          <h2 className="section-title mb-4">We Create Designs and Leverage Technology</h2>

          <div className="row g-3">
            <div className="col-md-4 col-sm-6"><div className="tech-card">Natural Language Processing</div></div>
            <div className="col-md-4 col-sm-6"><div className="tech-card">Virtual Reality</div></div>
            <div className="col-md-4 col-sm-6"><div className="tech-card">Augmented Reality</div></div>
            <div className="col-md-4 col-sm-6"><div className="tech-card">Blockchain Architecture</div></div>
            <div className="col-md-4 col-sm-6"><div className="tech-card">Image Processing</div></div>
            <div className="col-md-4 col-sm-6"><div className="tech-card">Internet of Things</div></div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------
            WORK SECTION
      ---------------------------------------------------- */}
      <section className="modern-work-section container my-5">
        <div className="modern-work-box">
          <h3 className="mw-sub">HOW WE WORK</h3>
          <h1 className="mw-title">You'll Love Our Work</h1>
          <p className="mw-desc">
            We deliver flawless and easy-to-use digital solutions backed by a strong
            technical team and 24/7 support system.
          </p>

          <button className="learn-btn" onClick={() => navigate("/blogs")}>
            Learn More
          </button>
        </div>
      </section>

    </div>
  );
}

export default Home;
