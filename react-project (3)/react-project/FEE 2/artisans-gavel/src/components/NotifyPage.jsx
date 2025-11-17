import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import './NotifyPage.css';

const NotifyPage = ({ auctions }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  // Find the auction by ID
  const auction = auctions.find(a => a.id === parseInt(id));

  // If auction not found or not upcoming, redirect
  React.useEffect(() => {
    if (!auction || auction.status !== 'upcoming') {
      navigate('/gallery');
    }
  }, [auction, navigate]);

  if (!auction) return null;

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate email
    if (!email) {
      setMessage('Please enter your email address');
      setMessageType('error');
      return;
    }

    if (!validateEmail(email)) {
      setMessage('Please enter a valid email address');
      setMessageType('error');
      return;
    }

    setIsSubmitting(true);
    setMessage('');

    try {
      // Simulate sending email notification
      // In a real application, you would send this to your backend API
      // which would handle the email sending using a service like SendGrid, Mailgun, etc.
      
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
      
      // Store the notification request (in real app, this would be saved to database)
      const notificationData = {
        auctionId: auction.id,
        auctionTitle: auction.title,
        auctionArtist: auction.artist,
        email: email,
        registeredAt: new Date().toISOString(),
        startTime: auction.startTime
      };
      
      console.log('Notification registered:', notificationData);
      
      // In production, you would call your backend API like this:
      /*
      const response = await fetch('/api/notifications/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(notificationData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to register notification');
      }
      */

      setMessage(`Success! You will be notified at ${email} when "${auction.title}" auction goes live.`);
      setMessageType('success');
      setEmail('');
      
      // Redirect back to gallery after 3 seconds
      setTimeout(() => {
        navigate('/gallery');
      }, 3000);

    } catch (error) {
      setMessage('Failed to register notification. Please try again.');
      setMessageType('error');
      console.error('Notification error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Navigation Bar */}
      <header className="notify-header-nav">
        <Link to="/" className="logo">Artisan's Gavel</Link>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/articles">Artists</Link></li>
          <li><Link to="/login" className="login-icon"><FiUser /></Link></li>
        </ul>
      </header>
      <div className="notify-page-container" style={{ marginTop: '80px' }}>
      <button className="back-button" onClick={() => navigate('/gallery')}>
        ← Back to Gallery
      </button>

      <div className="notify-content">
        <div className="notify-header">
          <h1>Get Notified</h1>
          <p className="subtitle">Never miss out on your favorite artwork</p>
        </div>

        <div className="auction-preview">
          <div className="preview-image">
            <img src={auction.image} alt={auction.title} />
            <span className="upcoming-badge">UPCOMING</span>
          </div>
          <div className="preview-details">
            <h2>{auction.title}</h2>
            <p className="artist">by {auction.artist}</p>
            <div className="auction-info">
              <div className="info-item">
                <span className="label">Starting Bid:</span>
                <span className="value">{auction.currentBid}</span>
              </div>
              <div className="info-item">
                <span className="label">Starts:</span>
                <span className="value">{auction.startTime}</span>
              </div>
              <div className="info-item">
                <span className="label">Estimate:</span>
                <span className="value">{auction.estimate}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="notification-form">
          <h3>Enter Your Email</h3>
          <p className="form-description">
            We'll send you an email notification when this auction goes live, 
            so you can place your bid at the right time.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="email-input"
                disabled={isSubmitting}
              />
            </div>

            {message && (
              <div className={`message-box ${messageType}`}>
                {message}
              </div>
            )}

            <button 
              type="submit" 
              className="notify-submit-button"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Registering...' : 'Notify Me When Live'}
            </button>
          </form>

          <div className="info-box">
            <h4>What happens next?</h4>
            <ul>
              <li>You'll receive a confirmation email shortly</li>
              <li>When the auction goes live, we'll send you an instant notification</li>
              <li>Click the link in the email to start bidding</li>
              <li>Your email will only be used for this auction notification</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default NotifyPage;
