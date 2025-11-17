import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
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
import './SaleDetailsPage.css';

// Register ChartJS components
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

const SaleDetailsPage = ({ auctions }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bidHistory, setBidHistory] = useState([]);
  const [chartData, setChartData] = useState(null);

  // Find the auction by ID
  const auction = auctions.find(a => a.id === parseInt(id));

  // Redirect if auction not found or not past
  useEffect(() => {
    if (!auction || auction.status !== 'past') {
      navigate('/gallery');
    }
  }, [auction, navigate]);

  // Generate realistic bid history
  useEffect(() => {
    if (!auction) return;

    const generateBidHistory = () => {
      const soldPrice = parseFloat(auction.soldFor.replace(/[^0-9.]/g, ''));
      const estimateMin = parseFloat(auction.estimate.split(' - ')[0].replace(/[^0-9.]/g, ''));
      
      // Starting bid is typically 60-70% of the minimum estimate
      const startingBid = Math.floor(estimateMin * 0.65);
      
      // Generate 7-8 bids with realistic increments
      const numberOfBids = Math.floor(Math.random() * 2) + 7; // 7 or 8 bids
      const bids = [];
      
      const bidders = [
        'John Anderson', 'Sarah Chen', 'Michael Roberts', 'Emily Watson',
        'David Martinez', 'Jennifer Lee', 'Robert Taylor', 'Lisa Johnson',
        'James Wilson', 'Maria Garcia', 'Thomas Brown', 'Anna Davis'
      ];

      let currentBid = startingBid;
      const priceIncrement = (soldPrice - startingBid) / (numberOfBids - 1);

      // Generate timestamps (auction ran for 2-3 hours)
      const auctionDuration = 2.5 * 60 * 60 * 1000; // 2.5 hours in milliseconds
      const endTime = new Date('2024-11-15T18:30:00'); // Example end time
      
      for (let i = 0; i < numberOfBids; i++) {
        const isLastBid = i === numberOfBids - 1;
        const bidAmount = isLastBid ? soldPrice : Math.floor(currentBid);
        
        // Calculate time for this bid (working backwards from end time)
        const timeOffset = ((numberOfBids - 1 - i) / numberOfBids) * auctionDuration;
        const bidTime = new Date(endTime.getTime() - timeOffset);
        
        bids.push({
          id: i + 1,
          amount: bidAmount,
          bidder: bidders[i % bidders.length],
          time: bidTime.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
          }),
          date: bidTime.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          }),
          isWinning: isLastBid
        });

        currentBid += priceIncrement + (Math.random() * priceIncrement * 0.3);
      }

      return bids.reverse(); // Show most recent first
    };

    const history = generateBidHistory();
    setBidHistory(history);

    // Prepare chart data
    const chartBids = [...history].reverse(); // Oldest to newest for chart
    const labels = chartBids.map((bid, idx) => `Bid ${idx + 1}`);
    const data = chartBids.map(bid => bid.amount);

    setChartData({
      labels,
      datasets: [
        {
          label: 'Bid Amount ($)',
          data: data,
          borderColor: 'rgb(102, 126, 234)',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: 'rgb(102, 126, 234)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
        }
      ]
    });
  }, [auction]);

  if (!auction) return null;

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          font: {
            size: 14,
            weight: 'bold'
          },
          color: '#2D3748'
        }
      },
      title: {
        display: true,
        text: 'Bid Price Fluctuation',
        font: {
          size: 18,
          weight: 'bold'
        },
        color: '#2D3748',
        padding: 20
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14
        },
        bodyFont: {
          size: 13
        },
        callbacks: {
          label: function(context) {
            return `Amount: $${context.parsed.y.toLocaleString('en-US')}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return '$' + value.toLocaleString('en-US');
          },
          font: {
            size: 12
          },
          color: '#4A5568'
        },
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      x: {
        ticks: {
          font: {
            size: 12
          },
          color: '#4A5568'
        },
        grid: {
          display: false
        }
      }
    }
  };

  const totalBids = bidHistory.length;
  const winningBid = bidHistory[0];
  const startingBid = bidHistory[bidHistory.length - 1];
  const priceIncrease = winningBid && startingBid 
    ? ((winningBid.amount - startingBid.amount) / startingBid.amount * 100).toFixed(1)
    : 0;

  return (
    <>
      {/* Navigation Bar */}
      <header className="sale-header-nav">
        <Link to="/" className="logo">Artisan's Gavel</Link>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/articles">Artists</Link></li>
          <li><Link to="/login" className="login-icon"><FiUser /></Link></li>
        </ul>
      </header>
      <div className="sale-details-page" style={{ marginTop: '80px' }}>
      <button className="back-button" onClick={() => navigate('/gallery')}>
        ← Back to Gallery
      </button>

      <div className="sale-details-container">
        <div className="sale-header">
          <div className="sale-header-content">
            <h1>Auction Sale Details</h1>
            <span className="sold-badge">SOLD</span>
          </div>
          <p className="sale-subtitle">Complete auction history and final results</p>
        </div>

        <div className="auction-overview">
          <div className="overview-image">
            <img src={auction.image} alt={auction.title} />
          </div>
          <div className="overview-details">
            <h2>{auction.title}</h2>
            <p className="artist-name">by {auction.artist}</p>
            
            <div className="sale-stats">
              <div className="stat-item highlight">
                <span className="stat-label">Final Sale Price</span>
                <span className="stat-value final-price">{auction.soldFor}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Estimate</span>
                <span className="stat-value">{auction.estimate}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Total Bids</span>
                <span className="stat-value">{totalBids}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Price Increase</span>
                <span className="stat-value">+{priceIncrease}%</span>
              </div>
            </div>

            <div className="artwork-info">
              <h3>Artwork Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Year:</span>
                  <span className="info-value">{auction.year}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Medium:</span>
                  <span className="info-value">{auction.medium}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Dimensions:</span>
                  <span className="info-value">{auction.dimensions}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Provenance:</span>
                  <span className="info-value">{auction.provenance}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="chart-section">
          <div className="chart-container">
            {chartData && (
              <Line data={chartData} options={chartOptions} />
            )}
          </div>
        </div>

        <div className="bid-history-section">
          <h3>Complete Bid History</h3>
          <p className="history-description">
            All bids placed during this auction, showing the competitive bidding process
          </p>
          
          <div className="bid-history-table">
            <div className="table-header">
              <div className="header-cell">Bid #</div>
              <div className="header-cell">Amount</div>
              <div className="header-cell">Bidder</div>
              <div className="header-cell">Time</div>
              <div className="header-cell">Status</div>
            </div>
            
            <div className="table-body">
              {bidHistory.map((bid, index) => (
                <div 
                  key={bid.id} 
                  className={`table-row ${bid.isWinning ? 'winning-bid' : ''}`}
                >
                  <div className="table-cell bid-number">
                    {bidHistory.length - index}
                  </div>
                  <div className="table-cell bid-amount">
                    ${bid.amount.toLocaleString('en-US')}
                  </div>
                  <div className="table-cell bidder-name">
                    {bid.bidder}
                  </div>
                  <div className="table-cell bid-time">
                    <div className="time">{bid.time}</div>
                    <div className="date">{bid.date}</div>
                  </div>
                  <div className="table-cell bid-status">
                    {bid.isWinning ? (
                      <span className="status-badge winning">
                        🏆 Winning Bid
                      </span>
                    ) : (
                      <span className="status-badge outbid">Outbid</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sale-summary">
          <h3>Auction Summary</h3>
          <div className="summary-content">
            <p>
              This auction concluded on <strong>{winningBid?.date}</strong> at{' '}
              <strong>{winningBid?.time}</strong> with a final winning bid of{' '}
              <strong>{auction.soldFor}</strong> by <strong>{winningBid?.bidder}</strong>.
            </p>
            <p>
              The bidding started at <strong>${startingBid?.amount.toLocaleString('en-US')}</strong> and 
              increased by <strong>{priceIncrease}%</strong> over the course of <strong>{totalBids} bids</strong>, 
              demonstrating strong interest in this exceptional piece by {auction.artist}.
            </p>
            <p className="estimate-note">
              The final sale price {
                parseFloat(auction.soldFor.replace(/[^0-9.]/g, '')) > 
                parseFloat(auction.estimate.split(' - ')[1].replace(/[^0-9.]/g, ''))
                ? 'exceeded'
                : 'was within'
              } the pre-auction estimate of {auction.estimate}.
            </p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default SaleDetailsPage;
