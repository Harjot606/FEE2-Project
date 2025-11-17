import React, { useEffect } from "react";
import "./Home.css";
import stars from "../assets/stars.png";
import moon from "../assets/moon.png";
import mountainsBehind from "../assets/download.png";
import mountainsFront from "../assets/download1.png";
import art6 from "../assets/art6.jpg";
import art7 from "../assets/art7.avif";
import ge from "../assets/ge.avif";
import { Link } from "react-router-dom";
import { FiUser } from "react-icons/fi"; // 1. ADDED: Import the icon

const Home = () => {
  useEffect(() => {
    // 🌙 Parallax Scroll Effect
    const starsEl = document.getElementById("stars");
    const moonEl = document.getElementById("moon");
    const mountainsBehindEl = document.getElementById("mountains_behind");
    const mountainsFrontEl = document.getElementById("mountains_front");
    const textEl = document.getElementById("text");
    const btnEl = document.getElementById("btn");
    const headerEl = document.querySelector("header");

    const handleScroll = () => {
      const value = window.scrollY;
      if (starsEl) starsEl.style.left = value * 0.25 + "px";
      if (moonEl) moonEl.style.top = value * 1.05 + "px";
      if (mountainsBehindEl) mountainsBehindEl.style.top = value * 0.5 + "px";
      if (mountainsFrontEl) mountainsFrontEl.style.top = value * 0 + "px";
      if (textEl) {
        textEl.style.marginRight = value * 4 + "px";
        textEl.style.marginTop = value * 1.5 + "px";
      }
      if (btnEl) btnEl.style.marginTop = value * 1.5 + "px";
      if (headerEl) headerEl.style.top = value * 0.5 + "px";
    };

    window.addEventListener("scroll", handleScroll);

    // 🌟 Slider Script
    const slides = document.querySelectorAll(".slide");
    let index = 0;
    function showSlide() {
      if (slides.length > 0) {
        slides.forEach((slide) => slide.classList.remove("active"));
        slides[index].classList.add("active");
        index = (index + 1) % slides.length;
      }
    }
    showSlide();
    const sliderInterval = setInterval(showSlide, 4000);

    // 🎨 Welcome Popup
    const popup = document.getElementById("welcomePopup");
    const closeBtn = document.getElementById("closeWelcome");
    if (popup && closeBtn) {
      popup.style.display = "flex";
      closeBtn.addEventListener("click", () => {
        popup.style.display = "none";
      });
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(sliderInterval);
      // Clean up popup listener if component unmounts
      if (closeBtn) {
        closeBtn.removeEventListener("click", () => {
          popup.style.display = "none";
        });
      }
    };
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div>
      {/* ===== HEADER ===== */}
      <header>
        <a href="#" className="logo">
          Artisan's Gavel
        </a>
        <ul>
          <li>
            <a href="#" className="active">
              Home
            </a>
          </li>
          <li><a href="/services">Services</a></li>
          <li><a href="/gallery">Gallery</a></li>
          <li><a href="/artists">Artists</a></li>
          {/* 2. MODIFIED: Replaced text link with icon link */}
          <li>
            <a href="/login" className="login-icon">
              <FiUser />
            </a>
          </li>
        </ul>
      </header>

      {/* ===== HERO SECTION ===== */}
      <section>
        <img src={stars} id="stars" alt="stars" />
        <img src={moon} id="moon" alt="moon" />
        <img
          src={mountainsBehind}
          id="mountains_behind"
          alt="mountains behind"
        />
        <h2 id="text">Artisan's Gavel</h2>
        <a href="#sec" id="btn">
          Explore
        </a>
        <img
          src={mountainsFront}
          id="mountains_front"
          alt="mountains front"
        />
      </section>

      {/* ===== SLIDER SECTION ===== */}
      <section className="slider">
        <div className="slides">
          <div className="slide active">
            <img src={art6} alt="Artwork 1" />
            <div className="slider-content">
              <h1>Discover Masterpieces</h1>
              <p>Explore timeless works of art from around the world.</p>
              <div className="slider-buttons">
                <a href="/gallery" className="btn">
                  Explore Gallery
                </a>
              </div>
            </div>
          </div>

          <div className="slide">
            <img src={art7} alt="Customer Reviews" />
            <div className="slider-content">
              <h1>Share Your Review</h1>
              <p>Rate your experience and let us know how we’re doing.</p>
              <div className="slider-buttons">
                <Link to="/review" className="btn">
                  Leave a Review
                </Link>
              </div>
            </div>
          </div>

          <div className="slide">
            <img src={ge} alt="Artwork 3" />
            <div className="slider-content">
              <h1>Upload Your Art</h1>
              <p>Share your creations and showcase them to a global audience.</p>
              <div className="slider-buttons">
                <a href="/upload-art" className="btn">
                  Upload Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARTICLES SECTION ===== */}
      <section className="articles" id="articles">
        <div className="articles-header">
          <h2>Latest Articles</h2>
        </div>

        <div className="articles-grid">
          <article className="article-card">
            <div className="article-meta">
              <span className="tag">Digital</span>
              <span className="date">📅 Aug 25, 2025</span>
            </div>
            <h3>The Rise of Digital Art</h3>
            <p>
              Explore how NFTs and digital mediums are reshaping the art market,
              changing the way collectors and artists interact.
            </p>
            <div className="article-footer">
              <span className="author">✍️ John Smith</span>
              <span className="read-time">⏱ 4 min read</span>
            </div>
            <a href="/articles" className="btn">
              Read More
            </a>
          </article>

          <article className="article-card">
            <div className="article-meta">
              <span className="tag">Auctions</span>
              <span className="date">📅 Aug 20, 2025</span>
            </div>
            <h3>Top 10 Auctioned Paintings</h3>
            <p>
              A look at the most expensive artworks sold in recent years,
              showcasing timeless masterpieces and new records.
            </p>
            <div className="article-footer">
              <span className="author">✍️ Emily Carter</span>
              <span className="read-time">⏱ 5 min read</span>
            </div>
            <a href="/articles" className="btn">
              Read More
            </a>
          </article>

          <article className="article-card">
            <div className="article-meta">
              <span className="tag">Artists</span>
              <span className="date">📅 Aug 15, 2025</span>
            </div>
            <h3>Emerging Artists to Watch</h3>
            <p>
              Meet the rising stars of the contemporary art scene whose works are
              starting to turn heads at exhibitions and auctions.
            </p>
            <div className="article-footer">
              <span className="author">✍️ Sarah Lee</span>
              <span className="read-time">⏱ 3 min read</span>
            </div>
            <a href="/articles" className="btn">
              Read More
            </a>
          </article>
        </div>
      </section>

      {/* ===== DESCRIPTION SECTION ===== */}
      <div className="sec" id="sec">
        <h2>Discover the World of Art</h2>
        <p>
          Welcome to <strong>Artisan's Gavel</strong>, the ultimate destination
          where creativity meets opportunity. Our platform is designed to
          showcase the finest works of art and connect artists with art lovers,
          collectors, and investors through transparent auctions and exhibitions.
          <br />
          <br />
          Here, you can explore original masterpieces from emerging and
          established artists across diverse styles — from contemporary digital
          works to timeless oil paintings and sculptures. Each artwork tells a
          story, and with Artisan's Gavel, you have the chance to make that story
          a part of your own collection.
          <br />
          <br />
          Our auction system ensures fair bidding, giving every collector an
          equal opportunity to acquire unique pieces. Whether you’re a
          first-time buyer or an experienced collector, our curated auctions
          provide something for everyone.
          <br />
          <br />
          We also shine a spotlight on the artists themselves. Every
          brushstroke, sculpture, and digital creation is fueled by passion, and
          Artisan's Gavel is proud to provide a platform for artists to gain
          recognition, grow their careers, and reach a global audience.
          <br />
          <br />
          Join us in celebrating the power of art — whether you're here to
          showcase your creations, bid on extraordinary works, or simply immerse
          yourself in artistic expression.
          <strong> Artisan's Gavel is where the art community thrives.</strong>
        </p>
      </div>

      {/* ===== WELCOME POPUP ===== */}
      <div id="welcomePopup" className="welcome-popup">
        <div className="welcome-box">
          <h2>Welcome to Artisan's Gavel 🎨</h2>
          <p>
            Your gateway to timeless art, exclusive auctions, and inspiring
            creators.
          </p>
          <button id="closeWelcome" className="welcome-btn">
            Enter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;