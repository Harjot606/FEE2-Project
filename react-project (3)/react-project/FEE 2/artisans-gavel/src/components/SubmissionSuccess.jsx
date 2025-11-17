import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiCheckCircle, FiUser } from "react-icons/fi";
import "./SubmissionSuccess.css";

const SubmissionSuccess = () => {
  const [searchParams] = useSearchParams();
  
  const artistName = searchParams.get("artist") || "Unknown Artist";
  const artworkTitle = searchParams.get("title") || "Untitled";
  const category = searchParams.get("category") || "General";

  return (
    <div className="submission-success-page">
      {/* Header/Navbar */}
      <header className="success-header">
        <Link to="/" className="logo">
          ARTISAN'S GAVEL
        </Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/upload-art" className="active">Auctions</Link>
          <Link to="/artists">Artists</Link>
          <Link to="/login" className="login-icon">
            <FiUser />
          </Link>
        </nav>
      </header>

      {/* Success Content */}
      <div className="success-content">
        <div className="success-card">
          <FiCheckCircle className="success-icon" />
          <h1>Submission Successful!</h1>
          <p className="success-message">
            Your artwork has been submitted for review. Our team will evaluate it and contact you soon.
          </p>

          <div className="submission-details">
            <h2>Submission Details</h2>
            <div className="detail-row">
              <span className="detail-label">Artist:</span>
              <span className="detail-value">{artistName}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Artwork Title:</span>
              <span className="detail-value">{artworkTitle}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Category:</span>
              <span className="detail-value">{category}</span>
            </div>
          </div>

          <div className="next-steps">
            <h3>What's Next?</h3>
            <ul>
              <li>Our team will review your submission within 2-3 business days</li>
              <li>You'll receive an email with the evaluation results</li>
              <li>If approved, your artwork will be scheduled for auction</li>
              <li>We'll notify you about the auction date and starting bid</li>
            </ul>
          </div>

          <div className="action-buttons">
            <Link to="/upload-art" className="btn-secondary">
              Submit Another Artwork
            </Link>
            <Link to="/gallery" className="btn-primary">
              Browse Auctions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmissionSuccess;
