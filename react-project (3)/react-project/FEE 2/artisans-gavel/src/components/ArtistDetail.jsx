import React from "react";
import { useParams, Link } from "react-router-dom";
import { FiUser, FiArrowLeft, FiCalendar, FiAward, FiTrendingUp } from "react-icons/fi";
import "./ArtistDetail.css";

const ArtistDetail = () => {
  const { name: artistId } = useParams();

  // Artist database
  const artistsData = {
    "1": {
      id: 1,
      name: "MF Husain",
      specialty: "Modern Indian Art",
      bio: "Maqbool Fida Husain, better known as M.F. Husain, was a legendary Indian artist known as the 'Picasso of India'. He was a founding member of the Progressive Artists' Group and one of the most celebrated and internationally recognized Indian artists of the 20th century.",
      yearsActive: "1940 - 2011",
      notableWorks: 50,
      auctionCount: 12,
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop",
      exhibitions: [
        "Documenta, Kassel, Germany (1982)",
        "São Paulo Art Biennial, Brazil (1971)",
        "Victoria and Albert Museum, London (2006)",
        "Asia Society, New York (2004)"
      ],
      awards: [
        "Padma Shri (1955)",
        "Padma Bhushan (1973)",
        "Padma Vibhushan (1991)",
        "Raja Ravi Varma Award (2007)"
      ],
      artworks: [
        { 
          id: 1,
          title: "Horses Series", 
          currentBid: "₹45,00,000", 
          image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400",
          endTime: "2025-11-25",
          medium: "Oil on Canvas",
          year: "1985"
        },
        { 
          id: 2,
          title: "Mother Teresa", 
          currentBid: "₹38,00,000", 
          image: "https://images.unsplash.com/photo-1578926078633-24e6e1f49c16?w=400",
          endTime: "2025-11-28",
          medium: "Acrylic on Canvas",
          year: "1980"
        }
      ]
    },
    "2": {
      id: 2,
      name: "Raja Ravi Varma",
      specialty: "Realism & Portraiture",
      bio: "Raja Ravi Varma was an Indian painter and artist considered among the greatest painters in the history of Indian art. His works are one of the best examples of the fusion of European academic art with a purely Indian sensibility and iconography.",
      yearsActive: "1870 - 1906",
      notableWorks: 55,
      auctionCount: 8,
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop",
      exhibitions: [
        "World's Columbian Exposition, Chicago (1893)",
        "Vienna Art Exhibition (1873)",
        "National Gallery of Modern Art, New Delhi",
        "Sri Chitra Art Gallery, Thiruvananthapuram"
      ],
      awards: [
        "Kaisar-i-Hind Gold Medal (1904)",
        "Honorary Membership of Imperial Art Society",
        "Patron of Indian Art Movement"
      ],
      artworks: [
        { 
          id: 3,
          title: "Shakuntala", 
          currentBid: "₹85,00,000", 
          image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400",
          endTime: "2025-12-05",
          medium: "Oil on Canvas",
          year: "1870"
        },
        { 
          id: 4,
          title: "Lady with Lamp", 
          currentBid: "₹62,00,000", 
          image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=400",
          endTime: "2025-12-10",
          medium: "Oil on Canvas",
          year: "1875"
        }
      ]
    },
    "3": {
      id: 3,
      name: "Tyeb Mehta",
      specialty: "Modernist & Figurative",
      bio: "Tyeb Mehta was one of India's leading contemporary artists and one of the highest selling Indian artists at international auctions. His work is characterized by bold, simplified forms and dramatic use of color.",
      yearsActive: "1947 - 2009",
      notableWorks: 38,
      auctionCount: 15,
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop",
      exhibitions: [
        "Venice Biennale (1968)",
        "Tate Modern, London",
        "National Gallery of Modern Art, Mumbai",
        "Sotheby's and Christie's International Auctions"
      ],
      awards: [
        "Kalidas Samman (1988)",
        "Padma Bhushan (2007)",
        "Lalit Kala Akademi Fellowship"
      ],
      artworks: [
        { 
          id: 5,
          title: "Mahishasura", 
          currentBid: "₹95,00,000", 
          image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400",
          endTime: "2025-11-30",
          medium: "Oil on Canvas",
          year: "1997"
        },
        { 
          id: 6,
          title: "Diagonal Series", 
          currentBid: "₹72,00,000", 
          image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400",
          endTime: "2025-12-08",
          medium: "Acrylic on Canvas",
          year: "1975"
        }
      ]
    },
    "4": {
      id: 4,
      name: "S.H. Raza",
      specialty: "Abstract & Modernist",
      bio: "Syed Haider Raza was an Indian painter who lived and worked in France from 1950 until his death. He was a founding member of the Progressive Artists' Group and is best known for his abstract works and especially the iconic 'Bindu' series.",
      yearsActive: "1943 - 2016",
      notableWorks: 48,
      auctionCount: 20,
      image: "https://images.unsplash.com/photo-1464863979621-258859e62245?w=400&h=400&fit=crop",
      exhibitions: [
        "Salon des Indépendants, Paris",
        "National Gallery of Modern Art, New Delhi",
        "Centre Pompidou, Paris",
        "Berkeley Square Gallery, London"
      ],
      awards: [
        "Prix de la Critique, Paris (1956)",
        "Padma Shri (1981)",
        "Padma Bhushan (2007)",
        "Padma Vibhushan (2013)"
      ],
      artworks: [
        { 
          id: 7,
          title: "Bindu", 
          currentBid: "₹1,20,00,000", 
          image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400",
          endTime: "2025-12-15",
          medium: "Acrylic on Canvas",
          year: "2006"
        },
        { 
          id: 8,
          title: "Saurashtra", 
          currentBid: "₹88,00,000", 
          image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400",
          endTime: "2025-12-01",
          medium: "Oil on Canvas",
          year: "1983"
        }
      ]
    },
    "5": {
      id: 5,
      name: "FN Souza",
      specialty: "Expressionist",
      bio: "Francis Newton Souza was an Indian artist and founding member of the Progressive Artists' Group of India. His work is characterized by bold, expressive brushwork and a unique vision that challenged conventional artistic norms.",
      yearsActive: "1947 - 2002",
      notableWorks: 44,
      auctionCount: 10,
      image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&h=400&fit=crop",
      exhibitions: [
        "Tate Gallery, London",
        "Documenta II, Kassel",
        "National Gallery of Modern Art, New Delhi"
      ],
      awards: [
        "Guggenheim International Award (1958)",
        "Premium Imperiale Grants",
        "Padma Shri nomination"
      ],
      artworks: [
        { 
          id: 9,
          title: "Birth", 
          currentBid: "₹68,00,000", 
          image: "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=400",
          endTime: "2025-11-27",
          medium: "Oil on Board",
          year: "1955"
        },
        { 
          id: 10,
          title: "Landscape", 
          currentBid: "₹52,00,000", 
          image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400",
          endTime: "2025-12-03",
          medium: "Oil on Canvas",
          year: "1962"
        }
      ]
    }
  };

  // Add data for remaining artists (6-12) with similar structure
  const defaultArtists = {
    "6": { name: "Jamini Roy", specialty: "Folk & Modern Indian", yearsActive: "1920 - 1972" },
    "7": { name: "Nandalal Bose", specialty: "Indian Modern & Fresco", yearsActive: "1905 - 1966" },
    "8": { name: "Amrita Sher-Gil", specialty: "Modern Indian Painter", yearsActive: "1930 - 1941" },
    "9": { name: "B. Prabha", specialty: "Modernist Painter", yearsActive: "1950 - 2001" },
    "10": { name: "Jogen Chowdhury", specialty: "Contemporary & Figurative", yearsActive: "1960 - Present" },
    "11": { name: "Paresh Maity", specialty: "Expressionist Painter", yearsActive: "1985 - Present" },
    "12": { name: "Rina Banerjee", specialty: "Installation & Sculptor", yearsActive: "1995 - Present" }
  };

  const artist = artistsData[artistId] || {
    ...defaultArtists[artistId],
    bio: `${defaultArtists[artistId]?.name} is a renowned artist whose work has significantly contributed to the Indian art landscape.`,
    notableWorks: 30,
    auctionCount: 8,
    image: `https://images.unsplash.com/photo-${artistId}463453091185-61582044d556?w=400&h=400&fit=crop`,
    exhibitions: ["Major Gallery Exhibition", "International Art Fair", "National Museum Show"],
    awards: ["Art Excellence Award", "Lifetime Achievement"],
    artworks: []
  };

  return (
    <div className="artist-detail-page">
      {/* Header/Navbar */}
      <header className="artist-detail-header">
        <Link to="/" className="logo">
          ARTISAN'S GAVEL
        </Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/upload-art">Auctions</Link>
          <Link to="/artists" className="active">Artists</Link>
          <Link to="/login" className="login-icon">
            <FiUser />
          </Link>
        </nav>
      </header>

      {/* Artist Detail Content */}
      <div className="artist-detail-content">
        <Link to="/artists" className="back-btn">
          <FiArrowLeft /> Back to Artists
        </Link>

        {/* Artist Hero Section */}
        <div className="artist-hero-section">
          <div className="artist-hero-image">
            <img src={artist.image} alt={artist.name} />
          </div>
          <div className="artist-hero-info">
            <h1 className="artist-detail-name">{artist.name}</h1>
            <p className="artist-detail-specialty">{artist.specialty}</p>
            
            <div className="artist-quick-stats">
              <div className="quick-stat">
                <FiCalendar className="stat-icon" />
                <div>
                  <span className="stat-label">Active Years</span>
                  <span className="stat-value">{artist.yearsActive}</span>
                </div>
              </div>
              <div className="quick-stat">
                <FiAward className="stat-icon" />
                <div>
                  <span className="stat-label">Notable Works</span>
                  <span className="stat-value">{artist.notableWorks}</span>
                </div>
              </div>
              <div className="quick-stat">
                <FiTrendingUp className="stat-icon" />
                <div>
                  <span className="stat-label">Active Auctions</span>
                  <span className="stat-value">{artist.auctionCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Biography Section */}
        <section className="detail-section">
          <h2 className="section-title">Biography</h2>
          <p className="biography-text">{artist.bio}</p>
        </section>

        {/* Two Column Layout for Exhibitions and Awards */}
        <div className="two-column-section">
          <section className="detail-section">
            <h2 className="section-title">Notable Exhibitions</h2>
            <ul className="info-list">
              {artist.exhibitions?.map((exhibition, index) => (
                <li key={index}>{exhibition}</li>
              ))}
            </ul>
          </section>

          <section className="detail-section">
            <h2 className="section-title">Awards & Recognition</h2>
            <ul className="info-list">
              {artist.awards?.map((award, index) => (
                <li key={index}>{award}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Artworks/Auctions Section */}
        <section className="detail-section artworks-section">
          <h2 className="section-title">Available Artworks at Auction</h2>
          
          {artist.artworks && artist.artworks.length > 0 ? (
            <div className="artworks-grid">
              {artist.artworks.map((artwork) => (
                <div key={artwork.id} className="artwork-card">
                  <div className="artwork-image-wrapper">
                    <img src={artwork.image} alt={artwork.title} />
                  </div>
                  <div className="artwork-info">
                    <h3 className="artwork-title">{artwork.title}</h3>
                    <p className="artwork-medium">{artwork.medium} • {artwork.year}</p>
                    <div className="artwork-bid-info">
                      <div className="current-bid">
                        <span className="bid-label">Current Bid</span>
                        <span className="bid-amount">{artwork.currentBid}</span>
                      </div>
                      <div className="auction-end">
                        <span className="end-label">Ends on</span>
                        <span className="end-date">{new Date(artwork.endTime).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Link to={`/bid/${artwork.id}`} className="bid-now-btn">
                      Place Bid
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-artworks">
              <p>No artworks currently available for auction from this artist.</p>
              <Link to="/gallery" className="browse-btn">
                Browse All Auctions
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ArtistDetail;
