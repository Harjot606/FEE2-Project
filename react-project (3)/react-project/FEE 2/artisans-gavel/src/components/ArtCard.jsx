import React, { useState, useEffect } from 'react';

// ... (calculateTimeLeft function is the same) ...
function calculateTimeLeft(endTime) {
  // ...
}

function ArtCard({ art }) {
  // ... (all your state and effects for timers/bids are the same) ...
  const [currentBid, setCurrentBid] = useState(art.price);
  const [timeLeft, setTimeLeft] = useState(
    art.type === 'upcoming' ? calculateTimeLeft(art.endTime) : ''
  );

  useEffect(() => {
    // ... timer logic ...
  }, [art.endTime, art.type]); 

  useEffect(() => {
    // ... bid logic ...
  }, [art.type]);

  const handleClick = () => {
    window.location.href = `art-detail.html?id=${art.id}`;
  };

  const renderCardFooter = () => {
    // ... switch statement ...
  };

  return (
    <div className="card" onClick={handleClick}>
      <h4>{art.artist}</h4>
      
      {/* --- THIS IS THE ONLY CHANGE --- */}
      {/* It now uses the `art.image` prop directly, 
          which holds the imported image path */}
      <img src={art.image} alt={art.title} /> 
      
      <p><b>{art.title}</b></p>
      {renderCardFooter()}
    </div>
  );
}

export default ArtCard;