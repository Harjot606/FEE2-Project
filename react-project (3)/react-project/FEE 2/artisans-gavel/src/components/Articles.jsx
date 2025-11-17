import React, { useEffect, useRef } from "react";
import "./articles.css";

// Import all images
import art6 from "../assets/art6.jpg";
import auctips from "../assets/auctips.avif";
import coll from "../assets/coll.avif";
import aut from "../assets/aut.avif";
import art8 from "../assets/art8.avif";
import vin from "../assets/vin.avif";
import mm from "../assets/mm.avif";
import rm from "../assets/rm.avif";
import ge from "../assets/ge.avif";
import dre from "../assets/dre.avif";
import maj from "../assets/maj.avif";
import tim from "../assets/tim.avif";

const Articles = () => {
  // Create refs for all elements you need to interact with
  const pageRef = useRef(null);
  const searchBoxRef = useRef(null);
  const sliderRef = useRef(null);
  const leftBtnRef = useRef(null);
  const rightBtnRef = useRef(null);

  useEffect(() => {
    // Get elements from their refs, not the global document
    const searchBox = searchBoxRef.current;
    const slider = sliderRef.current;
    const leftBtn = leftBtnRef.current;
    const rightBtn = rightBtnRef.current;
    const page = pageRef.current; // This is our main '.articles-page' div

    // If any element isn't ready, exit early
    if (!searchBox || !page) {
      return;
    }

    // === Search filter functionality ===
    const articles = page.querySelectorAll(".article-card");
    const handleSearch = () => {
      const query = searchBox.value.toLowerCase();
      articles.forEach((article) => {
        const text = article.textContent.toLowerCase();
        article.style.display = text.includes(query) ? "block" : "none";
      });
    };
    searchBox.addEventListener("input", handleSearch);

    // === Trending slider controls (Defined safely) ===
    let autoScrollInterval;
    const sliderElements = [];
    const scrollAmount = 270;

    // Define functions in a scope accessible by cleanup
    const stopAutoScroll = () => clearInterval(autoScrollInterval);

    const handleRightClick = () => {
      if (slider) slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
    };
    const handleLeftClick = () => {
      if (slider) slider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    };
    const startAutoScroll = () => {
      if (!slider) return; // Guard
      autoScrollInterval = setInterval(() => {
        if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
          slider.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      }, 3000);
    };

    // Add listeners only if all slider elements exist
    if (slider && leftBtn && rightBtn) {
      rightBtn.addEventListener("click", handleRightClick);
      leftBtn.addEventListener("click", handleLeftClick);

      sliderElements.push(slider, leftBtn, rightBtn);
      sliderElements.forEach((el) => {
        el.addEventListener("mouseenter", stopAutoScroll);
        el.addEventListener("mouseleave", startAutoScroll);
      });
      startAutoScroll();
    }

    // === START: UPDATED FIX (Now scoped with 'page' ref) ===
    const removeStrayElements = () => {
      const children = Array.from(page.children);
      children.forEach((child) => {
        // --- ADDED 'articles-navbar' TO THE ALLOW-LIST ---
        const isValid =
          child.classList.contains("articles-navbar") ||
          child.classList.contains("symbol") ||
          child.classList.contains("heading") ||
          child.classList.contains("line") ||
          child.classList.contains("search-container") ||
          child.classList.contains("articles-grid") ||
          child.classList.contains("lightbox") ||
          child.classList.contains("trending-section");

        if (!isValid) {
          child.remove();
        }
      });
    };
    const cleanupTimer = setTimeout(removeStrayElements, 100);
    // === END: UPDATED FIX ===

    // Complete cleanup function
    return () => {
      // Always clean up search
      searchBox.removeEventListener("input", handleSearch);

      // Clean up timer
      clearTimeout(cleanupTimer);

      // Clean up slider *only if listeners were added*
      if (sliderElements.length > 0) {
        rightBtn.removeEventListener("click", handleRightClick);
        leftBtn.removeEventListener("click", handleLeftClick);
        stopAutoScroll();
        sliderElements.forEach((el) => {
          if (el) {
            el.removeEventListener("mouseenter", stopAutoScroll);
            el.removeEventListener("mouseleave", startAutoScroll);
          }
        });
      }
    };
  }, []); // Empty dependency array is correct, this runs once on mount.

  return (
    // Add the 'pageRef' to the root div
    <div className="articles-page" ref={pageRef}>
      {/* ===== NAVBAR ADDED BACK (with special class) ===== */}
      <header className="articles-navbar">
        <a href="/home" className="logo">
          Artisan's Gavel
        </a>
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/services">Services</a>
          </li>
          <li>
            <a href="/gallery">Gallery</a>
          </li>
          <li>
            <a href="/artists">Artists</a>
          </li>
          <li>
            <a href="/login">Login</a>
          </li>
        </ul>
      </header>

      {/* Site Title */}
      <div className="symbol">
        <h1>ARTISAN'S GAVEL</h1>
      </div>

      {/* Heading */}
      <h1 className="heading">Articles & Insights</h1>
      <h6 className="line">
        Explore stories, guides, and insights from the world of art and
        auctions.
      </h6>

      {/* Search Box */}
      <div className="search-container">
        {/* Add refs to the interactive elements */}
        <input
          type="text"
          id="searchBox"
          placeholder="Search articles..."
          ref={searchBoxRef}
        />
      </div>

      {/* Articles Grid */}
      <div className="articles-grid" id="articlesGrid">
        <a href="#img1" className="article-card">
          <img src={art6} alt="Art History" />
          <h2>The Evolution of Modern Art</h2>
          <p>
            A journey through the transformation of artistic expression across
            centuries.
          </p>
        </a>

        <a href="#img2" className="article-card">
          <img src={auctips} alt="Auction Tips" />
          <h2>Mastering the Art of Bidding</h2>
          <p>Essential tips to help you win auctions with confidence and strategy.</p>
        </a>

        <a href="#img3" className="article-card">
          <img src={coll} alt="Collector" />
          <h2>Inside a Collector’s Mind</h2>
          <p>
            Discover what drives collectors to pursue rare and timeless
            masterpieces.
          </p>
        </a>

        <a href="#img4" className="article-card">
          <img src={aut} alt="Authentication" />
          <h2>The Science of Authentication</h2>
          <p>How experts verify the authenticity and provenance of artworks.</p>
        </a>
      </div>

      {/* Lightboxes */}
      <div id="img1" className="lightbox">
        <a href="#" className="close">
          ✖
        </a>
        <img src={art6} alt="" />
      </div>
      <div id="img2" className="lightbox">
        <a href="#" className="close">
          ✖
        </a>
        <img src={auctips} alt="" />
      </div>
      <div id="img3" className="lightbox">
        <a href="#" className="close">
          ✖
        </a>
        <img src={coll} alt="" />
      </div>
      <div id="img4" className="lightbox">
        <a href="#" className="close">
          ✖
        </a>
        <img src={aut} alt="" />
      </div>

      {/* Trending section is intentionally removed per your request */}
    </div>
  );
};

export default Articles;