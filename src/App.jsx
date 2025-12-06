import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import ServicesPage from "./Components/ServicesPage/ServicesPage";
import Blogs from "./Components/Blogs/Blogs";
import Company from "./Pages/Company/Company";
import Contact from "./Components/Contact/Contact";
import 'bootstrap/dist/css/bootstrap.min.css';

// NEW PAGES
import About from "./Pages/About/About";
import Careers from "./Pages/Careers/Careers";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/company" element={<Company />} />
        <Route path="/contact" element={<Contact />} />

        {/* NEW ROUTES */}
        <Route path="/about" element={<About />} />
        <Route path="/careers" element={<Careers />} />
      

      </Routes>
      <Footer />

    </Router>
  );
}

export default App;
