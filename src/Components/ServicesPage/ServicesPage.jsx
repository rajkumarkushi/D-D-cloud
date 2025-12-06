import React, { useState } from "react";
import "../ServicesPage/ServicesPage.css";
import PremiumModal from "../PremiumModal/PremiumModal.jsx";

import { FaMobileAlt, FaLaptopCode, FaBullhorn, FaShoppingCart } from "react-icons/fa";

function ServicesPage() {
  const [selectedService, setSelectedService] = useState(null);

 const services = [
  {
    id: 1,
    name: "Mobile App Development",
    icon: <FaMobileAlt size={40} color="#FF8A00" />,
    description:
      "We build high-quality Android & iOS apps with smooth UI/UX and solid backend systems.",
    points: [
      "Native & Hybrid Apps",
      "API Integration",
      "Modern UI/UX",
      "Play Store & App Store Deployment"
    ]
  },
  {
    id: 2,
    name: "Web App Development",
    icon: <FaLaptopCode size={40} color="#FF8A00" />,
    description:
      "We develop powerful and scalable web apps using React, Node.js, Express, and MongoDB.",
    points: [
      "Frontend + Backend Development",
      "Secure REST APIs",
      "Admin Dashboards",
      "Cloud Deployment"
    ]
  },
  {
    id: 3,
    name: "Digital Marketing Services",
    icon: <FaBullhorn size={40} color="#FF8A00" />,
    description:
      "Boost your brand with our SEO, Google Ads, social media marketing, lead generation & branding services.",
    points: ["SEO Optimization", "Paid Ads", "Brand Awareness", "Lead Generation"]
  },
  {
    id: 4,
    name: "E-Commerce Development",
    icon: <FaShoppingCart size={40} color="#FF8A00" />,
    description:
      "We create complete e-commerce solutions including product management, cart systems, and secure payments.",
    points: [
      "Payment Gateway Integrations",
      "Product Dashboard",
      "Cart & Checkout",
      "Order Tracking System"
    ]
  },
  {
    id: 5,
    name: "DevOps & Cloud Services",
    icon: <i className="fa-solid fa-cloud-arrow-up" style={{ fontSize: "40px", color: "#FF8A00" }}></i>,
    description:
      "We automate infrastructure, CI/CD pipelines, monitoring, and cloud scalability using AWS, Docker & Kubernetes.",
    points: [
      "CI/CD Pipelines",
      "Docker + Kubernetes",
      "AWS / Azure / Google Cloud",
      "Infrastructure Automation"
    ]
  },
  {
    id: 6,
    name: "Custom Software Development",
    icon: <i className="fa-solid fa-code" style={{ fontSize: "40px", color: "#FF8A00" }}></i>,
    description:
      "We build tailor-made software solutions that align with your business workflows and long-term scalability.",
    points: [
      "Enterprise Software",
      "SaaS Development",
      "Workflow Automation",
      "Systems Integration"
    ]
  }
];


  return (
    <div className="services-page">

      {/* ------------------ HERO SECTION ------------------ */}
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>We provide top-notch digital solutions that drive real business growth.</p>
      </div>

      {/* ------------------ SERVICE CARDS ------------------ */}
      <div className="container py-5">
        <div className="row g-4">

          {services.map((service) => (
<div className="col-md-6 col-sm-12" key={service.id}>
              <div className="service-card shadow-sm">

                <div className="service-icon">{service.icon}</div>

                <h4>{service.name}</h4>

                <button
                  className="know-more-btn"
                  onClick={() => setSelectedService(service)}
                >
                  Know More →
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* ---------------- PREMIUM MODAL ---------------- */}
      {selectedService && (
        <PremiumModal
          show={true}
          onClose={() => setSelectedService(null)}
          title={selectedService.name}
          description={selectedService.description}
          points={selectedService.points}
          icon={selectedService.icon}
        />
      )}

    </div>
  );
}

export default ServicesPage;
