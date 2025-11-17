
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import "./ArtistGallery.css";

const ArtistsGallery = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeLetter, setActiveLetter] = useState("All");

  const artists = [
    { name: "Abhipsa Pradhan", specialty: "Contemporary, Painter" },
    { name: "Afza Tamkanat", specialty: "Contemporary, Mixed Media" },
    { name: "Ajay De", specialty: "Figurative, Watercolourist" },
    { name: "Ajay Samir", specialty: "Modern, Abstract" },
    { name: "Amit Bhar", specialty: "Figurative, Painter" },
    { name: "B. Prabha", specialty: "Modernist, Painter" },
    { name: "Gaganendranath Tagore", specialty: "Modernist, Cartoonist" },
    { name: "Jamini Roy", specialty: "Folk, Modern Indian" },
    { name: "Jogen Chowdhury", specialty: "Contemporary, Figurative" },
    { name: "Kartick Chandra Paul", specialty: "Traditional, Kalighat" },
    { name: "Laxman Aelay", specialty: "Contemporary, Rural" },
    { name: "MF Husain", specialty: "Modern Indian, Painter" },
    { name: "Nandalal Bose", specialty: "Indian Modern, Fresco" },
    { name: "Paresh Maity", specialty: "Expressionist, Painter" },
    { name: "Rina Banerjee", specialty: "Installation, Sculptor" },
    { name: "Satish Gujral", specialty: "Sculptor, Painter" },
    { name: "Subrata Das", specialty: "Modern, Impressionist" },
    { name: "T. Vaikuntam", specialty: "Contemporary, Figurative" },
    { name: "Zulekha Chaudhari", specialty: "Conceptual, Installation" },
    { name: "Raja Ravi Varma", specialty: "Realism, Portraiture" },
    { name: "Tyeb Mehta", specialty: "Modernist, Figurative" },
    { name: "VS Gaitonde", specialty: "Abstract, Non-Objective" },
    { name: "S.H. Raza", specialty: "Abstract, Modernist" },
    { name: "M.F. Husain", specialty: "Modern Indian, Painter" },
    { name: "FN Souza", specialty: "Expressionist, Painter" },
    { name: "Ram Kumar", specialty: "Modernist, Abstract" },
    { name: "Akbar Padamsee", specialty: "Modernist, Painter" },
    { name: "P.K. Sarovar", specialty: "Folk, Painter" },
    { name: "Shilpa Gupta", specialty: "Contemporary, Installation" },
    { name: "Jatin Das", specialty: "Figurative, Painter" },
    { name: "Zarina Hashmi", specialty: "Minimalist, Printmaker" },
    { name: "K.G. Subramanyan", specialty: "Modernist, Muralist" },
    { name: "Hema Upadhyay", specialty: "Installation, Photographer" },
    { name: "Mukesh Sharma", specialty: "Abstract, Sculptor" },
    { name: "Neeraj Goswami", specialty: "Contemporary, Figurative" },
    { name: "Qudus Mirza", specialty: "Conceptual, Critic" },
    { name: "Urmila Singh", specialty: "Abstract, Painter" },
    { name: "Vikram Singh", specialty: "Contemporary, Mixed Media" },
    { name: "Waman Dattatreya", specialty: "Modernist, Painter" },
    { name: "Xavier Mascaro", specialty: "Sculptor, Contemporary" },
    { name: "Yusuf Arrakal", specialty: "Figurative, Expressionist" },
  ];

  const alphabet = ["All", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

  const filteredArtists = artists.filter((artist) => {
    const nameLower = artist.name.toLowerCase();
    const searchMatch = nameLower.includes(searchTerm.toLowerCase());
    const letterMatch =
      activeLetter === "All" || nameLower.startsWith(activeLetter.toLowerCase());
    return searchMatch && letterMatch;
  });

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


      {/* Title */}
      <h2 className="artists-title">Explore Artists</h2>

      {/* Search + Filter */}
      <section className="artists-main">
        <div className="artists-search">
          <input
            type="text"
            placeholder="Search for an artist..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="artists-alphabet">
          {alphabet.map((letter) => (
            <span
              key={letter}
              onClick={() => setActiveLetter(letter)}
              className={activeLetter === letter ? "active-letter" : ""}
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Gallery */}
        <div className="artists-grid">
          {filteredArtists.length === 0 ? (
            <p className="no-artists">No artists found.</p>
          ) : (
            filteredArtists.map((artist) => (
              <Link
                key={artist.name}
                to={`/artist/${encodeURIComponent(artist.name)}`}
                className="artist-card"
              >
                <div className="artist-info">
                  <h4>{artist.name}</h4>
                  <p>{artist.specialty}</p>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default ArtistsGallery;