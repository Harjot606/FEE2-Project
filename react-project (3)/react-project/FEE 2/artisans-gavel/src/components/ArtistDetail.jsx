import React from "react";
import { useParams, Link } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import "./ArtistDetail.css";

const ArtistDetail = () => {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name);

  // Mock artist data (in a real app, fetch from backend or pass via props)
  const artistInfo = {
    name: decodedName,
    specialty: "Contemporary, Painter",
    biography: `${decodedName} is a renowned artist known for their unique style and contributions to the art world. Their work has been featured in major galleries and collections worldwide.`,
    exhibitions: [
      "Solo Exhibition at Modern Art Museum, 2023",
      "Group Show at International Biennale, 2022",
      "Featured at Contemporary Art Fair, 2021"
    ],
    awards: [
      "Art Excellence Award, 2023",
      "Emerging Artist Prize, 2020"
    ]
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
        <button onClick={() => window.history.back()} className="back-btn">
          ← Back to Artists
        </button>

        <h1 className="artist-name">{artistInfo.name}</h1>
        <p className="artist-specialty">{artistInfo.specialty}</p>

        <section className="artist-bio">
          <h2>Biography</h2>
          <p>{artistInfo.biography}</p>
        </section>

        <section className="artist-exhibitions">
          <h2>Notable Exhibitions</h2>
          <ul>
            {artistInfo.exhibitions.map((exhibition, index) => (
              <li key={index}>{exhibition}</li>
            ))}
          </ul>
        </section>

        <section className="artist-awards">
          <h2>Awards & Recognition</h2>
          <ul>
            {artistInfo.awards.map((award, index) => (
              <li key={index}>{award}</li>
            ))}
          </ul>
        </section>

        <section className="artist-artworks">
          <h2>Available Artworks</h2>
          <p className="no-artworks">No artworks currently available for auction.</p>
          <Link to="/gallery" className="browse-btn">
            Browse All Auctions
          </Link>
        </section>
      </div>
    </div>
  );
};

export default ArtistDetail;
