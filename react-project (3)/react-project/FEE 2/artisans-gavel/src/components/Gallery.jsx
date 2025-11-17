import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import './Gallery.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

// NOTE: Since the auctions state is now lifted to App.js (for routing), 
// we will initially keep the mock data here for the Detail View, but 
// eventually, you should pass the auctions array as a prop from App.js.

const Gallery = ({ auctions, setAuctions }) => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedAuction, setSelectedAuction] = useState(null);
  const [actionView, setActionView] = useState(null);
  const [priceRange, setPriceRange] = useState('all');
  const [selectedArtist, setSelectedArtist] = useState('all');
  const [showChart, setShowChart] = useState(true);
  
  const navigate = useNavigate();

  // ... (placeholderImages array remains the same) ...
  const placeholderImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP5ohhFGnpwySExaWBjIVAHbmKGe5TboveRA&s", // Art 1
    "https://as1.ftcdn.net/v2/jpg/05/55/71/34/1000_F_555713423_NBCFlEgrqzGws38IbXr9MNxtYopKjUPc.jpg", // Art 2
    "https://t4.ftcdn.net/jpg/03/06/74/43/360_F_306744387_86lXeTKPKbLm5CnWTIOBBa8feNu3ulmt.jpg", // Art 3
    "https://cdn11.bigcommerce.com/s-x49po/images/stencil/1500x1500/products/7210/16173/37x24-02__37180.1506574139.JPG?c=2&imbypass=on", // Art 4
    "https://sc0.blr1.digitaloceanspaces.com/large/881646-zktvcxpppe-1528289392.jpeg", // Art 5
    "https://cdn11.bigcommerce.com/s-x49po/images/stencil/1500x1500/products/125573/292756/handmade%2Fdownscaled%2Fh_lp8wtjovnb8_2000x2000__94394.1706199274.jpg?c=2", // Art 6
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr9dsFBjJTRSofA4mm2mcybW6UgdJqFnKU6w&s", // Art 7
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwGo3agT-rc4q1RdhRSwuSQ0yWvWPcIAqc-A&s", // Art 8
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh76OoZtLceQ-tr9-jZVB6y5cLzXbDgtZbUg&s"  // Art 9
  ];

  // NOTE: In a real app, this data would be fetched once in App.js and passed down.
  // For now, we put it back in useEffect so Gallery works independently, but 
  // you should move this data definition to App.js.
  useEffect(() => {
    if (auctions.length > 0) return; // Prevent re-setting if already provided by App.js
    const mockAuctions = [
      {
        id: 1,
        title: "Starry Night",
        artist: "Vincent Van Gogh",
        currentBid: "$2,500,000",
        status: "live",
        timeLeft: "2h 15m",
        image: placeholderImages[0],
        localImage: "art1.jpg",
        description: "A masterpiece of post-impressionist art, Starry Night depicts the view from the artist's asylum room at Saint-Rémy-de-Provence, just before sunrise, with the addition of an idealized village.",
        year: "1889",
        medium: "Oil on canvas",
        dimensions: "73.7 cm × 92.1 cm",
        provenance: "Acquired from the artist's estate, 1900",
        estimate: "$2,000,000 - $3,000,000"
      },
      {
        id: 2,
        title: "The Persistence of Memory",
        artist: "Salvador Dali",
        currentBid: "$1,800,000",
        status: "upcoming",
        startTime: "Starts in 3 days",
        image: placeholderImages[1],
        localImage: "art2.jpg",
        description: "This iconic surrealist work features melting clocks in a landscape setting, representing the fluidity and subjectivity of time in the dream world.",
        year: "1931",
        medium: "Oil on canvas",
        dimensions: "24 cm × 33 cm",
        provenance: "Private European collection",
        estimate: "$1,500,000 - $2,200,000"
      },
      {
        id: 3,
        title: "Girl with a Pearl Earring",
        artist: "Johannes Vermeer",
        currentBid: "$3,200,000",
        status: "past",
        soldFor: "$3,500,000",
        image: placeholderImages[2],
        localImage: "art3.jpeg",
        description: "Often referred to as the 'Mona Lisa of the North', this tronie depicts a European girl wearing an exotic dress and a large pearl earring.",
        year: "1665",
        medium: "Oil on canvas",
        dimensions: "44.5 cm × 39 cm",
        provenance: "Mauritshuis Museum collection",
        estimate: "$3,000,000 - $4,000,000"
      },
      {
        id: 4,
        title: "The Scream",
        artist: "Edvard Munch",
        currentBid: "$4,100,000",
        status: "live",
        timeLeft: "1h 30m",
        image: placeholderImages[3],
        localImage: "art4.webp",
        description: "A representation of modern human anxiety and existential dread, this iconic work has become one of the most recognizable images in art history.",
        year: "1893",
        medium: "Tempera on cardboard",
        dimensions: "91 cm × 73.5 cm",
        provenance: "Norwegian private collection",
        estimate: "$3,800,000 - $4,500,000"
      },
      {
        id: 5,
        title: "Water Lilies",
        artist: "Claude Monet",
        currentBid: "$2,900,000",
        status: "upcoming",
        startTime: "Starts tomorrow",
        image: placeholderImages[4],
        localImage: "art5.jpg",
        description: "From Monet's famous series painted in his garden at Giverny, this work captures the beautiful play of light and reflection on the water's surface.",
        year: "1916",
        medium: "Oil on canvas",
        dimensions: "200 cm × 200 cm",
        provenance: "Direct from artist's family",
        estimate: "$2,500,000 - $3,500,000"
      },
      {
        id: 6,
        title: "The Night Watch",
        artist: "Rembrandt",
        currentBid: "$5,000,000",
        status: "past",
        soldFor: "$5,200,000",
        image: placeholderImages[5],
        localImage: "art6.jpg",
        description: "One of the most famous Dutch Golden Age paintings, this massive canvas depicts a city militia moving out, led by Captain Frans Banninck Cocq.",
        year: "1642",
        medium: "Oil on canvas",
        dimensions: "363 cm × 437 cm",
        provenance: "Rijksmuseum deaccession",
        estimate: "$4,500,000 - $6,000,000"
      },
      {
        id: 7,
        title: "Guernica",
        artist: "Pablo Picasso",
        currentBid: "$6,800,000",
        status: "live",
        timeLeft: "4h 45m",
        image: placeholderImages[6],
        localImage: "art7.jpg",
        description: "A powerful political statement, this monumental painting portrays the suffering of people and animals wrought by violence and chaos.",
        year: "1937",
        medium: "Oil on canvas",
        dimensions: "349 cm × 776 cm",
        provenance: "Museum of Modern Art, New York",
        estimate: "$6,000,000 - $8,000,000"
      },
      {
        id: 8,
        title: "The Birth of Venus",
        artist: "Sandro Botticelli",
        currentBid: "$3,700,000",
        status: "upcoming",
        startTime: "Starts in 1 week",
        image: placeholderImages[7],
        localImage: "art8.jpg",
        description: "Depicting the goddess Venus arriving at the shore after her birth, this Renaissance masterpiece celebrates beauty and love.",
        year: "1485",
        medium: "Tempera on canvas",
        dimensions: "172.5 cm × 278.9 cm",
        provenance: "Uffizi Gallery collection",
        estimate: "$3,200,000 - $4,000,000"
      },
      {
        id: 9,
        title: "American Gothic",
        artist: "Grant Wood",
        currentBid: "$1,500,000",
        status: "past",
        soldFor: "$1,600,000",
        image: placeholderImages[8],
        localImage: "art9.jpg",
        description: "One of the most familiar images in 20th-century American art, this painting represents the American pioneer spirit.",
        year: "1930",
        medium: "Oil on beaverboard",
        dimensions: "78 cm × 65.3 cm",
        provenance: "Art Institute of Chicago",
        estimate: "$1,200,000 - $1,800,000"
      }
    ];

    setAuctions(mockAuctions);
  }, [auctions, setAuctions]);


  const dataToUse = auctions.length > 0 ? auctions : [];

  // Extract unique artists for filter
  const uniqueArtists = [...new Set(dataToUse.map(a => a.artist))].sort();

  // Helper function to parse price string to number
  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    return parseFloat(priceStr.replace(/[$,]/g, ''));
  };

  const filteredAuctions = dataToUse.filter(auction => {
    // Status filter
    if (activeFilter !== 'all' && auction.status !== activeFilter) return false;
    
    // Artist filter
    if (selectedArtist !== 'all' && auction.artist !== selectedArtist) return false;
    
    // Price range filter
    if (priceRange !== 'all') {
      const price = parsePrice(auction.currentBid || auction.soldFor);
      switch(priceRange) {
        case 'under1m':
          if (price >= 1000000) return false;
          break;
        case '1m-3m':
          if (price < 1000000 || price >= 3000000) return false;
          break;
        case '3m-5m':
          if (price < 3000000 || price >= 5000000) return false;
          break;
        case 'over5m':
          if (price < 5000000) return false;
          break;
        default:
          break;
      }
    }
    
    return true;
  });

  // Generate chart data for sold auctions
  const generateChartData = () => {
    const soldAuctions = dataToUse
      .filter(a => a.status === 'past')
      .sort((a, b) => a.id - b.id);

    return {
      labels: soldAuctions.map(a => a.title.length > 15 ? a.title.substring(0, 15) + '...' : a.title),
      datasets: [
        {
          label: 'Sold Price (USD)',
          data: soldAuctions.map(a => parsePrice(a.soldFor) / 1000000),
          borderColor: '#d4af37',
          backgroundColor: 'rgba(212, 175, 55, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: '#f4d03f',
          pointBorderColor: '#d4af37',
          pointBorderWidth: 2,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: '#d4af37',
          font: {
            size: 14,
            weight: '600',
          },
        },
      },
      title: {
        display: true,
        text: 'Auction Price Trends - Sold Artworks',
        color: '#d4af37',
        font: {
          size: 18,
          weight: '600',
        },
      },
      tooltip: {
        backgroundColor: 'rgba(10, 10, 10, 0.9)',
        titleColor: '#d4af37',
        bodyColor: '#fff',
        borderColor: '#d4af37',
        borderWidth: 1,
        padding: 12,
        displayColors: true,
        callbacks: {
          label: function(context) {
            return `Price: $${context.parsed.y.toFixed(2)}M`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(212, 175, 55, 0.1)',
        },
        ticks: {
          color: '#d4af37',
          font: {
            size: 12,
            weight: '500',
          },
          callback: function(value) {
            return '$' + value + 'M';
          },
        },
      },
      x: {
        grid: {
          color: 'rgba(212, 175, 55, 0.1)',
        },
        ticks: {
          color: '#d4af37',
          font: {
            size: 11,
            weight: '500',
          },
          maxRotation: 45,
          minRotation: 45,
        },
      },
    },
  };

  const getStatusBadge = (status, auction) => {
    switch (status) {
      case 'live':
        return <span className="status-badge live">LIVE • {auction.timeLeft}</span>;
      case 'upcoming':
        return <span className="status-badge upcoming">UPCOMING • {auction.startTime}</span>;
      case 'past':
        return <span className="status-badge past">SOLD • {auction.soldFor}</span>;
      default:
        return null;
    }
  };

  const handleImageError = (e, auctionId, localImage) => {
    console.log(`Image failed to load, trying local image: ${localImage}`);
    // Try local image path as fallback
    e.target.src = `./assets/${localImage}`;

    // If local image also fails, use colored placeholder
    e.target.onerror = () => {
      e.target.src = `https://via.placeholder.com/300x200/4A5568/FFFFFF?text=Art+${auctionId}`;
    };
  };

  const handleAuctionClick = (auction) => {
    setSelectedAuction(auction);
    setActionView(null);
  };

  const handleBackToGallery = () => {
    setSelectedAuction(null);
  };

  // MODIFIED: getActionButton navigates to the new BidPage component for 'live' auctions
  const getActionButton = (auction) => {
    if (auction.status === 'live') {
      // Use navigate to go to the new bidding route
      return <button className="action-button live-bid" onClick={() => navigate(`/bid/${auction.id}`)}>Place Bid Now</button>;
    }
    
    // If a view is already open, don't show the main button
    if (actionView) return null;

    switch (auction.status) {
      case 'upcoming':
        return <button className="action-button upcoming-notify" onClick={() => navigate(`/notify/${auction.id}`)}>Get Notified</button>;
      case 'past':
        return <button className="action-button past-view" onClick={() => navigate(`/sale-details/${auction.id}`)}>View Sale Details</button>;
      default:
        return null;
    }
  };

  // Detailed Auction View
  if (selectedAuction) {
    return (
      <>
        {/* Navigation Bar */}
        <header className="gallery-header">
          <Link to="/" className="logo">Artisan's Gavel</Link>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery" className="active">Gallery</Link></li>
            <li><Link to="/articles">Artists</Link></li>
            <li><Link to="/login" className="login-icon"><FiUser /></Link></li>
          </ul>
        </header>
        <div className="gallery-detail">
        <button className="back-button" onClick={handleBackToGallery}>
          ← Back to Gallery
        </button>

        <div className="detail-container">
          <div className="detail-image">
            <img
              src={selectedAuction.image}
              alt={selectedAuction.title}
              onError={(e) => handleImageError(e, selectedAuction.id, selectedAuction.localImage)}
            />
            {getStatusBadge(selectedAuction.status, selectedAuction)}
          </div>

          <div className="detail-content">
            <div className="detail-header">
              <h1>{selectedAuction.title}</h1>
              <h2>by {selectedAuction.artist}</h2>
              <div className="price-info">
                <span className="current-bid-large">
                  {selectedAuction.status === 'past' ? 'Sold For:' : 'Current Bid:'}
                  <strong>{selectedAuction.status === 'past' ? selectedAuction.soldFor : selectedAuction.currentBid}</strong>
                </span>
                {selectedAuction.status !== 'past' && (
                  <span className="estimate">Estimate: {selectedAuction.estimate}</span>
                )}
              </div>
            </div>

            <div className="art-details">
              <h3>Artwork Details</h3>
              <div className="details-grid">
                <div className="detail-item">
                  <span className="label">Year:</span>
                  <span className="value">{selectedAuction.year}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Medium:</span>
                  <span className="value">{selectedAuction.medium}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Dimensions:</span>
                  <span className="value">{selectedAuction.dimensions}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Provenance:</span>
                  <span className="value">{selectedAuction.provenance}</span>
                </div>
              </div>
            </div>

            <div className="description">
              <h3>Description</h3>
              <p>{selectedAuction.description}</p>
            </div>

            <div className="action-section">
              {getActionButton(selectedAuction)}

              {/* Conditional Notify Form */}
              {actionView === 'notify' && (
                <div className="action-content-box notify-form">
                  <div className="action-box-header">
                    <h4>Get Notified</h4>
                    <button className="close-action-box" onClick={() => setActionView(null)}>×</button>
                  </div>
                  <p>Enter your email to be notified when this auction goes live.</p>
                  <div className="bid-input-group">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="bid-input"
                    />
                    <button className="submit-bid">Notify Me</button>
                  </div>
                </div>
              )}

              {/* Conditional Sale Info Box */}
              {actionView === 'saleInfo' && (
                <div className="action-content-box sale-info">
                  <div className="action-box-header">
                    <h4>Sale Details</h4>
                    <button className="close-action-box" onClick={() => setActionView(null)}>×</button>
                  </div>
                  <p>This auction has concluded. See the final results below.</p>
                  <div className="sale-details-grid">
                    <div className="sale-detail-item">
                      <span className="label">Winning Bid:</span>
                      <span className="value">{selectedAuction.soldFor}</span>
                    </div>
                    <div className="sale-detail-item">
                      <span className="label">Estimate:</span>
                      <span className="value">{selectedAuction.estimate}</span>
                    </div>
                    <div className="sale-detail-item">
                      <span className="label">Bids Placed:</span>
                      <span className="value">42</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
      </>
    );
  }

  // Main Gallery View
  return (
    <>
      {/* Navigation Bar */}
      <header className="gallery-header">
        <Link to="/" className="logo">Artisan's Gavel</Link>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/gallery" className="active">Gallery</Link></li>
          <li><Link to="/articles">Artists</Link></li>
          <li><Link to="/login" className="login-icon"><FiUser /></Link></li>
        </ul>
      </header>
      <div className="gallery" style={{ paddingTop: '100px' }}>
      <div className="gallery-page-header">
        <h1>Art Auction Gallery</h1>
        <p>Discover and bid on exceptional artworks from around the world</p>
      </div>

      <div className="filter-buttons">
        <button
          className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Auctions ({dataToUse.length})
        </button>
        <button
          className={`filter-btn ${activeFilter === 'live' ? 'active' : ''}`}
          onClick={() => setActiveFilter('live')}
        >
          Live Auction ({dataToUse.filter(a => a.status === 'live').length})
        </button>
        <button
          className={`filter-btn ${activeFilter === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveFilter('upcoming')}
        >
          Upcoming Auctions ({dataToUse.filter(a => a.status === 'upcoming').length})
        </button>
        <button
          className={`filter-btn ${activeFilter === 'past' ? 'active' : ''}`}
          onClick={() => setActiveFilter('past')}
        >
          Past Auctions ({dataToUse.filter(a => a.status === 'past').length})
        </button>
      </div>

      {/* Advanced Filters */}
      <div className="advanced-filters">
        <div className="filter-group">
          <label htmlFor="artist-filter">Filter by Artist:</label>
          <select
            id="artist-filter"
            value={selectedArtist}
            onChange={(e) => setSelectedArtist(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Artists ({uniqueArtists.length})</option>
            {uniqueArtists.map(artist => (
              <option key={artist} value={artist}>{artist}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="price-filter">Filter by Price Range:</label>
          <select
            id="price-filter"
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Prices</option>
            <option value="under1m">Under $1M</option>
            <option value="1m-3m">$1M - $3M</option>
            <option value="3m-5m">$3M - $5M</option>
            <option value="over5m">Over $5M</option>
          </select>
        </div>

        <button 
          className="toggle-chart-btn"
          onClick={() => setShowChart(!showChart)}
        >
          {showChart ? 'Hide' : 'Show'} Price Trends Chart
        </button>
      </div>

      {/* Price Trends Chart */}
      {showChart && dataToUse.filter(a => a.status === 'past').length > 0 && (
        <div className="chart-container">
          <Line data={generateChartData()} options={chartOptions} />
        </div>
      )}

      <div className="auctions-grid">
        {filteredAuctions.map(auction => (
          <div
            key={auction.id}
            className="auction-card"
            onClick={() => handleAuctionClick(auction)}
          >
            <div className="card-image">
              <img
                src={auction.image}
                alt={auction.title}
                onError={(e) => handleImageError(e, auction.id, auction.localImage)}
              />
              {getStatusBadge(auction.status, auction)}
            </div>
            <div className="card-content">
              <h3 className="art-title">{auction.title}</h3>
              <p className="artist-name">by {auction.artist}</p>
              <div className="bid-info">
                <span className="current-bid">Current Bid: {auction.currentBid}</span>
              </div>
              <button className="bid-button">
                {auction.status === 'live' ? 'Place Bid' :
                  auction.status === 'upcoming' ? 'View Details' : 'View Results'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredAuctions.length === 0 && (
        <div className="no-auctions">
          <h3>No auctions found</h3>
          <p>There are no {activeFilter} auctions at the moment.</p>
        </div>
      )}
      </div>
    </>
  );
};

export default Gallery;