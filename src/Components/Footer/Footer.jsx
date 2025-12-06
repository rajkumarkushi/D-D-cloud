// import React from "react";
// import "./Footer.css";
// import {
//   FaPhoneAlt,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaFacebookF,
//   FaLinkedinIn,
//   FaTwitter,
//   FaInstagram,
//   FaYoutube,
// } from "react-icons/fa";

// const Footer = () => {
//   return (
//     <footer className="tvisha-footer">
//       <div className="footer-container">

//         {/* WE ARE REVIEWED */}
//         <div className="footer-section reviewed">
//           <h3>WE ARE REVIEWED</h3>
//           <div className="review-logos">
//             <img src="logo1.png" alt="Top Developers" />
//             <img src="logo2.png" alt="App Development Award" />
//             <img src="logo3.png" alt="Top Rated Company" />
//           </div>
//           <ul>
//             <li>100% Service quality</li>
//             <li>Certified Agency</li>
//             <li>Satisfaction Guaranteed</li>
//           </ul>
//           <img src="iso.png" alt="ISO Certification" className="iso-logo" />
//         </div>

//         {/* USEFUL LINKS */}
//         <div className="footer-section">
//           <h3>USEFUL LINKS</h3>
//           <ul>
//             <li><a href="#">Mobile App Development</a></li>
//             <li><a href="#">Android App Development</a></li>
//             <li><a href="#">iOS App Development</a></li>
//             <li><a href="#">Web App Development</a></li>
//             <li><a href="#">Custom Software Development</a></li>
//             <li><a href="#">UX/UI Design</a></li>
//             <li><a href="#">Hire a Tech</a></li>
//           </ul>

//           <h4>USEFUL FILES</h4>
//           <p>Brochures | PPT | Downloads</p>
//         </div>

//         {/* TECHNOLOGY */}
//         <div className="footer-section">
//           <h3>TECHNOLOGY</h3>
//           <ul>
//             <li><a href="#">DevOps Development</a></li>
//             <li><a href="#">Cloud Computing</a></li>
//             <li><a href="#">PHP Development</a></li>
//             <li><a href="#">E-Commerce Development</a></li>
//             <li><a href="#">CRM Services</a></li>
//             <li><a href="#">Hybrid App Development</a></li>
//             <li><a href="#">CMS Systems</a></li>
//             <li><a href="#">DBMS Services</a></li>
//             <li><a href="#">Web Design Services</a></li>
//           </ul>
//         </div>

//         {/* CONTACT INFO */}
//         <div className="footer-section contact-info">
//           <h3>CONTACT INFO</h3>

//           <p>
//             <FaPhoneAlt className="footer-icon" /> +91 90632 08523
//           </p>
//           <p>
//             <FaEnvelope className="footer-icon" /> info@ddcloud.in
//           </p>
//           <p>
//             <FaMapMarkerAlt className="footer-icon" /> 40-41-5, Hyderabad - 500082
//           </p>

//           <div className="social-icons">
//             <a href="#"><FaFacebookF /></a>
//             <a href="#"><FaLinkedinIn /></a>
//             <a href="#"><FaTwitter /></a>
//             <a href="#"><FaInstagram /></a>
//             <a href="#"><FaYoutube /></a>
//           </div>
//         </div>

//       </div>

//       {/* Optional footer bottom */}
//       {/* <div className="footer-bottom">
//         © 2025 DD Cloud Technologies. All rights reserved.
//       </div> */}
//     </footer>
//   );
// };

// export default Footer;
import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <h3 className="footer-title">My Company</h3>
          <p>
            #123, Main Street<br />
            Hyderabad, Telangana - 500001<br />
            India
          </p>

          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Email:</strong> info@mycompany.com</p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h3 className="footer-title">Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Our Services</a></li>
            <li><a href="/portfolio">Portfolio</a></li>
            <li><a href="/blog">Blog</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h3 className="footer-title">Support</h3>
          <ul>
            <li><a href="/faq">FAQ</a></li>
            <li><a href="/help">Help Center</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms & Conditions</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h3 className="footer-title">Follow Us</h3>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
            <a href="#">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} My Company. All Rights Reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
