import React from "react";
import {
  FaGavel,
  FaMoneyBillWave,
  FaLock,
  FaPalette,
  FaSearch,
  FaHandshake,
} from "react-icons/fa";
import "./services.css";

const servicesData = [
  {
    icon: <FaGavel />,
    title: "Art Auctions",
    description:
      "Join our live or online auctions to bid on rare and exquisite artworks from renowned artists worldwide.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Valuation Services",
    description:
      "Get professional, certified valuations for your art collection to ensure accurate market pricing.",
  },
  {
    icon: <FaLock />,
    title: "Private Sales",
    description:
      "Secure and discreet transactions for high-value art pieces with our exclusive client network.",
  },
  {
    icon: <FaPalette />,
    title: "Exhibitions & Previews",
    description:
      "Attend curated exhibitions and previews before major auctions to explore featured collections.",
  },
  {
    icon: <FaSearch />,
    title: "Art Advisory",
    description:
      "Receive expert guidance on building, managing, and diversifying your art collection portfolio.",
  },
  {
    icon: <FaHandshake />,
    title: "Consignment",
    description:
      "Partner with us to sell your artwork to a global audience of collectors and investors.",
  },
];

const Navbar = () => (
  <nav className="navbar">
    <div className="nav-logo">Artisan’s Gavel</div>
    <ul className="nav-links">
      <li><a href="/">Home</a></li>
      <li><a href="/services">Services</a></li>
      <li><a href="/gallery">Gallery</a></li>
      <li><a href="/artists">Artists</a></li>
      <li><a href="/login">Login</a></li>
    </ul>
  </nav>
);

const Services = () => {
  return (
    <section className="services-section">
      {/* NAVBAR */}
      <Navbar />

      <div className="services-wrapper">
        <h2 className="services-title">
          Our <br /> Auction <br /> Services
        </h2>

        <div className="services-content">
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
