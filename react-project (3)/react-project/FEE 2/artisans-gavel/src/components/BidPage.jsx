import React, { useState, useEffect, useRef } from 'react'; // <-- 1. Import useRef
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';

const BidPage = ({ auctions }) => {
  // Use useParams to get the ID from the URL (e.g., /bid/1)
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the auction object using the ID from the URL
  const auction = auctions.find(a => a.id === parseInt(id));

  // If the auction isn't found or is not live, redirect back
  useEffect(() => {
    if (!auction || auction.status !== 'live') {
      // Navigate back to the gallery page if the auction is invalid or not live
      navigate('/gallery');
    }
  }, [auction, navigate]);

  if (!auction) return null; // Render nothing while redirecting

  // --- Bidding Logic States (using the live auction data) ---
  const parseCurrentBid = (bidString) => {
    return parseFloat(bidString.replace(/[^0-9.]/g, ''));
  };

  // Initialize states based on the live auction data
  const initialBidValue = parseCurrentBid(auction.currentBid);
  const [currentBid, setCurrentBid] = useState(initialBidValue);
  const [userBid, setUserBid] = useState(initialBidValue + 100);
  
  // Set initial timer to 1 minute (60 seconds)
  const [timer, setTimer] = useState(60); 
  
  const [bids, setBids] = useState([
    { amount: initialBidValue, user: 'Initial Bid', time: new Date().toLocaleTimeString() }
  ]);
  const [message, setMessage] = useState('');

  // --- 2. Create a ref to track the timer ---
  const timerRef = useRef(timer);

  // Timer useEffect
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer(prevTime => prevTime - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // --- 3. Keep the timer ref updated ---
  useEffect(() => {
    timerRef.current = timer;
  }, [timer]);


  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${h}h ${m}m ${s}s`;
  };

  const handleBidChange = (e) => {
    const nextBid = parseFloat(e.target.value);
    setUserBid(isNaN(nextBid) ? currentBid + 100 : nextBid);
  };

  // --- 4. MODIFIED placeBid FUNCTION ---
  const placeBid = () => {
    if (userBid <= currentBid) {
      setMessage(`Your bid must be higher than the current bid of $${currentBid.toLocaleString('en-US')}.`);
      return;
    }

    const newBid = parseFloat(userBid.toFixed(2));

    // 1. Place User's Bid Immediately
    setCurrentBid(newBid);
    const newBidEntry = {
      amount: newBid,
      user: 'You',
      time: new Date().toLocaleTimeString()
    };
    
    // Use functional update for safety
    setBids(prevBids => [newBidEntry, ...prevBids]);

    setMessage(
      `Success! Your bid of $${newBid.toLocaleString('en-US')} is the highest bid.`
    );
    // Note: We don't update setUserBid yet

    // 2. Schedule Competitor's Bid in 10 seconds
    setTimeout(() => {
      // Check if auction is still running using the ref
      if (timerRef.current <= 0) {
        console.log("Auction ended before competitor could bid.");
        // Optional: Update message to confirm they won if the auction ended
        if(timerRef.current <= 0) {
          setMessage(
            `The auction has ENDED. Your bid of $${newBid.toLocaleString('en-US')} was the winning bid!`
          );
        }
        return; // Don't place competitor bid if auction is over
      }

      // If auction is still live, place competitor bid
      const competitorBid = newBid + 50;
      const competitorBidEntry = {
        amount: competitorBid,
        user: 'Competitor',
        time: new Date().toLocaleTimeString()
      };

      // Use functional updates to get the latest state
      setCurrentBid(competitorBid);
      setBids(prevBids => [competitorBidEntry, ...prevBids]);
      setUserBid(competitorBid + 100); 

      setMessage(
        `You were outbid after 10 seconds! The new bid is $${competitorBid.toLocaleString('en-US')}.`
      );

    }, 10000); // 10000 milliseconds = 10 seconds
  };
  // --- END OF MODIFICATION ---
  
  const handleImageError = (e, auctionId) => {
      e.target.src = `https://via.placeholder.com/300x300/4A5568/FFFFFF?text=Art+${auctionId}`;
  };

  // Inline CSS for the BidPage to match your theme
  const inlineStyles = `
    .bid-page-container {
      max-width: 1000px;
      margin: 2rem auto;
      padding: 2rem;
      background: #2D3748; /* Dark background to match art titles/header */
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    }
    .bid-page-header {
      color: #F7FAFC;
      border-bottom: 2px solid #4A5568;
      padding-bottom: 1rem;
      margin-bottom: 2rem;
      text-align: center;
    }
    .bid-page-header h1 {
      font-size: 2.5rem;
      margin: 0;
      color: #4299E1;
    }
    .bid-page-header h2 {
      font-size: 1.25rem;
      font-weight: 400;
      color: #A0AEC0;
      margin: 0.5rem 0 0 0;
    }
    .bid-details-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }
    .bid-art-info {
      background: #4A5568;
      padding: 1.5rem;
      border-radius: 8px;
    }
    .bid-art-info img {
      width: 100%;
      height: 300px;
      object-fit: cover;
      border-radius: 8px;
      margin-bottom: 1rem;
    }
    .bid-art-info p {
      color: #E2E8F0;
      margin-bottom: 0.5rem;
      font-size: 1.1rem;
    }
    .bid-art-info strong {
      color: #F7FAFC;
    }
    .bid-action-panel {
      background: #F7FAFC;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    }
    .timer-box {
      background: #E53E3E;
      color: white;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
      margin-bottom: 1.5rem;
      font-size: 1.2rem;
      font-weight: 700;
    }
    .current-bid-display {
      text-align: center;
      margin-bottom: 1.5rem;
    }
    .current-bid-display .label {
      font-size: 1.1rem;
      color: #718096;
    }
    .current-bid-display .value {
      font-size: 2.5rem;
      font-weight: 800;
      color: #2C5AA0;
    }
    .bid-input-group-page {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    .bid-input-page {
      padding: 0.8rem;
      border: 2px solid #E2E8F0;
      border-radius: 8px;
      font-size: 1.1rem;
    }
    .submit-bid-page {
      padding: 1rem;
      background: linear-gradient(135deg, #E53E3E, #FC8181);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .submit-bid-page:hover {
      background: linear-gradient(135deg, #C53030, #E53E3E);
      transform: translateY(-2px);
    }
    .message-box {
      padding: 1rem;
      border-radius: 8px;
      margin-top: 1rem;
      font-weight: 600;
      /* Default to success (green) */
      color: #2F855A;
      background: #C6F6D5;
      text-align: center;
    }
    /* Error/Outbid message styling (red) */
    .message-box.error {
        color: #E53E3E;
        background: #FED7D7;
    }
    .bid-history {
      margin-top: 2rem;
    }
    .bid-history h3 {
      color: #F7FAFC;
      border-bottom: 1px solid #4A5568;
      padding-bottom: 0.5rem;
      margin-bottom: 1rem;
    }
    .bid-list {
      list-style: none;
      padding: 0;
      max-height: 250px;
      overflow-y: auto;
      background: #4A5568;
      border-radius: 8px;
    }
    .bid-item {
      display: flex;
      justify-content: space-between;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #2D3748;
      color: #E2E8F0;
    }
    .bid-item:last-child {
      border-bottom: none;
    }
    .bid-item .amount {
      font-weight: 700;
      color: #FC8181;
    }
    /* Highlight user's bids */
    .bid-item .user-you {
      font-weight: 700;
      color: #68D391; /* Green for user's bids */
    }
     .bid-item .user {
      font-weight: 500;
    }
    .back-button {
      background: #4A5568;
      color: #F7FAFC;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      cursor: pointer;
      margin-bottom: 1rem;
      transition: background 0.2s;
    }
    .back-button:hover {
      background: #2D3748;
    }


    /* Media Queries for Responsiveness */
    @media (max-width: 768px) {
      .bid-details-grid {
        grid-template-columns: 1fr;
      }
      .bid-page-header h1 {
        font-size: 2rem;
      }
      .current-bid-display .value {
        font-size: 2rem;
      }
    }
  `;

  return (
    <>
      {/* Navigation Bar */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '20px 50px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 10000,
        background: 'rgba(43, 16, 85, 0.9)',
        backdropFilter: 'blur(10px)'
      }}>
        <Link to="/" className="logo" style={{
          color: '#fff',
          fontWeight: 700,
          textDecoration: 'none',
          fontSize: '1.8em',
          textTransform: 'uppercase',
          letterSpacing: '2px'
        }}>Artisan's Gavel</Link>
        <ul style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          listStyle: 'none',
          margin: 0,
          padding: 0
        }}>
          <li style={{ marginLeft: '20px' }}><Link to="/" style={{ textDecoration: 'none', padding: '6px 15px', color: '#fff', borderRadius: '20px' }}>Home</Link></li>
          <li style={{ marginLeft: '20px' }}><Link to="/services" style={{ textDecoration: 'none', padding: '6px 15px', color: '#fff', borderRadius: '20px' }}>Services</Link></li>
          <li style={{ marginLeft: '20px' }}><Link to="/gallery" style={{ textDecoration: 'none', padding: '6px 15px', color: '#fff', borderRadius: '20px' }}>Gallery</Link></li>
          <li style={{ marginLeft: '20px' }}><Link to="/articles" style={{ textDecoration: 'none', padding: '6px 15px', color: '#fff', borderRadius: '20px' }}>Artists</Link></li>
          <li style={{ marginLeft: '20px' }}><Link to="/login" style={{ textDecoration: 'none', padding: '8px', color: '#fff', borderRadius: '50%', fontSize: '1.2em', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiUser /></Link></li>
        </ul>
      </header>
      <div className="bid-page-container" style={{ marginTop: '80px' }}>
      {/* Inline Styles */}
      <style>{inlineStyles}</style>

      <button className="back-button" onClick={() => navigate('/gallery')}>
        ← Back to Gallery
      </button>

      <div className="bid-page-header">
        <h1>Live Auction: {auction.title}</h1>
        <h2>by {auction.artist}</h2>
      </div>

      <div className="bid-details-grid">
        <div className="bid-art-info">
          <img
            src={auction.image}
            alt={auction.title}
            onError={(e) => handleImageError(e, auction.id)}
          />
          <p>
            <strong>Estimate:</strong> {auction.estimate}
          </p>
          <p>
            <strong>Dimensions:</strong> {auction.dimensions}
          </p>
          <p>
            <strong>Medium:</strong> {auction.medium}
          </p>
        </div>

        <div className="bid-action-panel">
          <div className="timer-box">
            TIME LEFT: {timer > 0 ? formatTime(timer) : 'SOLD'}
          </div>

          <div className="current-bid-display">
            <span className="label">Current Highest Bid</span>
            <div className="value">
              ${currentBid.toLocaleString('en-US')}
            </div>
          </div>

          <div className="bid-input-group-page">
            <input
              type="number"
              value={userBid}
              onChange={handleBidChange}
              step="100"
              min={currentBid + 1}
              placeholder={`Enter $${(currentBid + 1).toLocaleString('en-US')} or higher`}
              className="bid-input-page"
            />
            <button className="submit-bid-page" onClick={placeBid} disabled={timer <= 0 || userBid <= currentBid}>
              Place Bid of ${userBid.toLocaleString('en-US')}
            </button>
          </div>

          {/* 5. Update message box logic to handle error/outbid styling */}
          {message && (
            <div 
              className={`message-box ${
                message.includes('must be higher') || message.includes('outbid')
                  ? 'error' 
                  : ''
              }`}
            >
              {message}
            </div>
          )}
        </div>
      </div>

      <div className="bid-history">
        <h3>Bid History</h3>
        <ul className="bid-list">
          {bids.map((bid, index) => (
            <li key={index} className="bid-item">
              <span className="amount">${bid.amount.toLocaleString('en-US')}</span>
              {/* Highlight the user's name in the bid history */}
              <span className={bid.user === 'You' ? 'user-you' : 'user'}>
                by {bid.user}
              </span>
              <span className="time">{bid.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </>
  );
};

export default BidPage;