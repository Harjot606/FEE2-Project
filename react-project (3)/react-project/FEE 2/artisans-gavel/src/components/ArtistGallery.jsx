import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiUser, FiSearch } from "react-icons/fi";
import "./ArtistGallery.css";

const ArtistsGallery = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const artists = [
    { 
      id: 1,
      name: "MF Husain", 
      specialty: "Modern Indian Art",
      bio: "Legendary modernist painter, known as the 'Picasso of India'",
      yearsActive: "1940 - 2011",
      notableWorks: 50,
      auctionCount: 12,
      image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop",
      artworks: [
        { title: "Horses Series", currentBid: "₹45,00,000", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400" },
        { title: "Mother Teresa", currentBid: "₹38,00,000", image: "https://images.unsplash.com/photo-1578926078633-24e6e1f49c16?w=400" }
      ]
    },
    { 
      id: 2,
      name: "Raja Ravi Varma", 
      specialty: "Realism & Portraiture",
      bio: "Father of modern Indian art, master of realistic portraiture",
      yearsActive: "1870 - 1906",
      notableWorks: 55,
      auctionCount: 8,
      image: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&h=400&fit=crop",
      artworks: [
        { title: "Shakuntala", currentBid: "₹85,00,000", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400" },
        { title: "Lady with Lamp", currentBid: "₹62,00,000", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=400" }
      ]
    },
    { 
      id: 3,
      name: "Tyeb Mehta", 
      specialty: "Modernist & Figurative",
      bio: "One of India's most expensive modernist painters",
      yearsActive: "1947 - 2009",
      notableWorks: 38,
      auctionCount: 15,
      image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=400&h=400&fit=crop",
      artworks: [
        { title: "Mahishasura", currentBid: "₹95,00,000", image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400" },
        { title: "Diagonal Series", currentBid: "₹72,00,000", image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400" }
      ]
    },
    { 
      id: 4,
      name: "S.H. Raza", 
      specialty: "Abstract & Modernist",
      bio: "Abstract painter famous for the iconic 'Bindu' series",
      yearsActive: "1943 - 2016",
      notableWorks: 48,
      auctionCount: 20,
      image: "https://images.unsplash.com/photo-1464863979621-258859e62245?w=400&h=400&fit=crop",
      artworks: [
        { title: "Bindu", currentBid: "₹1,20,00,000", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400" },
        { title: "Saurashtra", currentBid: "₹88,00,000", image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400" }
      ]
    },
    { 
      id: 5,
      name: "FN Souza", 
      specialty: "Expressionist",
      bio: "Founding member of the Progressive Artists' Group",
      yearsActive: "1947 - 2002",
      notableWorks: 44,
      auctionCount: 10,
      image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&h=400&fit=crop",
      artworks: [
        { title: "Birth", currentBid: "₹68,00,000", image: "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=400" },
        { title: "Landscape", currentBid: "₹52,00,000", image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400" }
      ]
    },
    { 
      id: 6,
      name: "Jamini Roy", 
      specialty: "Folk & Modern Indian",
      bio: "Iconic folk artist who revolutionized modern Indian art",
      yearsActive: "1920 - 1972",
      notableWorks: 40,
      auctionCount: 18,
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop",
      artworks: [
        { title: "Mother and Child", currentBid: "₹42,00,000", image: "https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=400" },
        { title: "Cat Series", currentBid: "₹35,00,000", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400" }
      ]
    },
    { 
      id: 7,
      name: "Nandalal Bose", 
      specialty: "Indian Modern & Fresco",
      bio: "Pioneer of modern Indian art and contextual modernism",
      yearsActive: "1905 - 1966",
      notableWorks: 45,
      auctionCount: 9,
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop",
      artworks: [
        { title: "Sati", currentBid: "₹58,00,000", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=400" },
        { title: "Haripura Posters", currentBid: "₹48,00,000", image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400" }
      ]
    },
    { 
      id: 8,
      name: "Amrita Sher-Gil", 
      specialty: "Modern Indian Painter",
      bio: "Pioneer of modern Indian art, known for depictions of Indian women",
      yearsActive: "1930 - 1941",
      notableWorks: 35,
      auctionCount: 6,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      artworks: [
        { title: "Three Girls", currentBid: "₹1,50,00,000", image: "https://images.unsplash.com/photo-1580477667995-2b94f01c9516?w=400" },
        { title: "The Bride's Toilet", currentBid: "₹1,25,00,000", image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400" }
      ]
    },
    { 
      id: 9,
      name: "B. Prabha", 
      specialty: "Modernist Painter",
      bio: "Pioneer modernist known for portraying Indian women with grace",
      yearsActive: "1950 - 2001",
      notableWorks: 32,
      auctionCount: 14,
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop",
      artworks: [
        { title: "Women at Work", currentBid: "₹32,00,000", image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400" },
        { title: "Rural Life", currentBid: "₹28,00,000", image: "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=400" }
      ]
    },
    { 
      id: 10,
      name: "Jogen Chowdhury", 
      specialty: "Contemporary & Figurative",
      bio: "Contemporary master known for unique figurative style",
      yearsActive: "1960 - Present",
      notableWorks: 35,
      auctionCount: 11,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
      artworks: [
        { title: "The Couple", currentBid: "₹38,00,000", image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=400" },
        { title: "Standing Figure", currentBid: "₹42,00,000", image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400" }
      ]
    },
    { 
      id: 11,
      name: "Paresh Maity", 
      specialty: "Expressionist Painter",
      bio: "Contemporary expressionist with a vibrant color palette",
      yearsActive: "1985 - Present",
      notableWorks: 28,
      auctionCount: 16,
      image: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=400&h=400&fit=crop",
      artworks: [
        { title: "Waterscapes", currentBid: "₹25,00,000", image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=400" },
        { title: "Birds in Flight", currentBid: "₹30,00,000", image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400" }
      ]
    },
    { 
      id: 12,
      name: "Rina Banerjee", 
      specialty: "Installation & Sculptor",
      bio: "Contemporary installation artist exploring identity and diaspora",
      yearsActive: "1995 - Present",
      notableWorks: 18,
      auctionCount: 7,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      artworks: [
        { title: "Take me to the palace", currentBid: "₹55,00,000", image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?w=400" },
        { title: "Viola", currentBid: "₹48,00,000", image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=400" }
      ]
    }
  ];

  const filteredArtists = artists.filter((artist) =>
    artist.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="artists-gallery-page">
      {/* Header */}
      <header className="artist-gallery-header">
        <Link to="/" className="logo">ARTISAN'S GAVEL</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/upload-art">Auctions</Link>
          <Link to="/artists" className="active">Artists</Link>
          <Link to="/login" className="login-icon"><FiUser /></Link>
        </nav>
      </header>

      {/* Main Container with Two Sections */}
      <div className="artists-container">
        {/* Left Section - Search and Filters */}
        <aside className="artists-sidebar">
          <div className="sidebar-content">
            <div className="artists-hero-sidebar">
              <h1 className="artists-title">Discover Artists</h1>
              <p className="artists-subtitle">Explore renowned artists</p>
            </div>

            <div className="artists-search-container">
              <div className="search-box">
                <FiSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search artists..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <p className="results-count">
                {filteredArtists.length} {filteredArtists.length === 1 ? 'Artist' : 'Artists'} Found
              </p>
            </div>

         
          </div>
        </aside>

        {/* Right Section - Scrollable Artists Grid */}
        <section className="artists-main-section">
          <div className="artists-grid">
            {filteredArtists.length === 0 ? (
              <div className="no-artists">
                <p>No artists found matching "{searchTerm}"</p>
                <button onClick={() => setSearchTerm("")} className="clear-search-btn">
                  Clear Search
                </button>
              </div>
            ) : (
              filteredArtists.map((artist) => (
                <Link
                  key={artist.id}
                  to={`/artist/${artist.id}`}
                  className="artist-card"
                >
                  <div className="artist-image-wrapper">
                    <img src={artist.image} alt={artist.name} className="artist-image" />
                    <div className="artist-badge">{artist.auctionCount} Auctions</div>
                  </div>
                  <div className="artist-info">
                    <h3 className="artist-name">{artist.name}</h3>
                    <p className="artist-specialty">{artist.specialty}</p>
                    <p className="artist-bio">{artist.bio}</p>
                    <div className="artist-stats">
                      <span className="stat-item">
                        <strong>{artist.notableWorks}</strong> Works
                      </span>
                      <span className="stat-item">
                        <strong>{artist.yearsActive}</strong>
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ArtistsGallery;
