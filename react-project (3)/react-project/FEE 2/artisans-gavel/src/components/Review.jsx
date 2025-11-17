import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Review.css";

const Review = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const feedback = [
    "I just hate it 😠",
    "I don’t like it 😕",
    "It’s okay 🙂",
    "I like it 😊",
    "I just love it 🤩",
  ];

  const handleClick = (index) => {
    setRating(index);
  };

  const handlePost = () => {
    if (rating === 0) {
      setMessage("Please select a rating before posting!");
      setSubmitted(false);
      return;
    }

    if (reviewText.trim() === "") {
      setMessage("Please describe your experience!");
      setSubmitted(false);
      return;
    }

    const reviewData = {
      rating,
      reviewText,
      feedback: feedback[rating - 1],
    };

    console.log("✅ Review submitted:", reviewData);

    setSubmitted(true);
    setMessage("Thank you for your feedback! 💬");
    setRating(0);
    setReviewText("");
  };

  return (
    <>
      {/* ✅ NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo">Artisan's Gavel</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/artists">Artists</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>

      {/* ✅ REVIEW SECTION */}
      <div className="review-container">
        <div className="review-card">
          <h2 className="review-title">Rate Your Experience</h2>

          <div className="stars">
            {[1, 2, 3, 4, 5].map((index) => (
              <i
                key={index}
                className={`fa-solid fa-star ${
                  index <= (hover || rating) ? "active" : ""
                }`}
                onClick={() => handleClick(index)}
                onMouseEnter={() => setHover(index)}
                onMouseLeave={() => setHover(0)}
              ></i>
            ))}
          </div>

          <p className="feedback-text">
            {rating > 0 ? feedback[rating - 1] : ""}
          </p>

          <textarea
            className="review-textarea"
            placeholder="Describe your experience..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          ></textarea>

          <button className="review-button" onClick={handlePost}>
            Post
          </button>

          {message && (
            <p
              className={`message ${submitted ? "success" : "error"}`}
              style={{ marginTop: "10px" }}
            >
              {message}
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Review;
