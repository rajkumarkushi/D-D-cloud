import React, { useState, useEffect } from "react";
import "./Banner.css";

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Full Stack",
      subtitle: "Development Excellence",
      tagline: "Building powerful digital solutions",
      bgGradient: "linear-gradient(135deg, #ff7a18 0%, #af002d 100%)",
      mainImage: "/images/bannerImage.jpeg",
      rightImage:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Science & art of",
      subtitle: "App Development",
      tagline: "at work for you",
      bgGradient: "linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)",
      mainImage:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80",
      rightImage:
        "https://images.unsplash.com/photo-1527698266440-12104e498a51?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Innovative",
      subtitle: "Solutions",
      tagline: "for your business",
      bgGradient: "linear-gradient(135deg, #4a90e2 0%, #5ba3f5 100%)",
      mainImage:
        "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=1600&q=80",
      rightImage:
        "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Creative",
      subtitle: "Design & Development",
      tagline: "crafted with care",
      bgGradient: "linear-gradient(135deg, #9b59b6 0%, #af7ac5 100%)",
      mainImage:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80",
      rightImage:
        "https://images.unsplash.com/photo-1526668697817-ec4f564f84c4?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const AUTO_PLAY_INTERVAL = 6000;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [slides.length]);

  const goToSlide = (index) => setCurrentSlide(index);

  return (
    <section className="banner-container">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`banner-slide ${index === currentSlide ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.mainImage})` }}
        >
          <div className="banner-overlay" />
          <div className="banner-content">
            <div
              className="banner-text-box"
              style={{ background: slide.bgGradient }}
            >
              <h1>{slide.title}</h1>
              <h2>{slide.subtitle}</h2>
              <p>{slide.tagline}</p>
            </div>
            <div
              className="banner-right-panel"
              style={{ backgroundImage: `url(${slide.rightImage})` }}
            />
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="banner-navigation">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`nav-dot ${index === currentSlide ? "active" : ""}`}
            onClick={() => goToSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;
