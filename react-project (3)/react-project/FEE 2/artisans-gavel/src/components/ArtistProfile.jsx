/ArtistProfile.jsx/
import React from "react";
import { useParams, Link } from "react-router-dom";
import "./ArtistProfile.css";

const artists = [
  {
    name: "Abhipsa Pradhan",
    specialty: "Contemporary, Painter",
    bio: "Abhipsa Pradhan is a rising Indian artist known for her bold color palette and emotional depth in abstract forms.",
  },
  {
    name: "Afza Tamkanat",
    specialty: "Contemporary, Mixed Media",
    bio: "Afza Tamkanat works with layered textures, blending traditional forms with modern themes.",
  },
  {
    name: "Ajay De",
    specialty: "Figurative, Watercolourist",
    bio: "Ajay De’s watercolor compositions capture human emotions and nature’s subtle tones.",
  },
  {
    name: "Amit Bhar",
    specialty: "Contemporary, Realism",
    bio: "Amit Bhar is known for his vibrant depictions of rural life and expressive use of color and light.",
  },
  {
    name: "Anjolie Ela Menon",
    specialty: "Contemporary, Figurative",
    bio: "Anjolie Ela Menon is one of India’s leading contemporary artists, known for her iconic portraits and luminous brushwork.",
  },
  {
    name: "Jogen Chowdhury",
    specialty: "Modern, Expressionist",
    bio: "Jogen Chowdhury’s unique style combines modernist abstraction with the folk traditions of Bengal.",
  },
  {
    name: "M.F. Husain",
    specialty: "Modern, Cubist, Expressionist",
    bio: "Maqbool Fida Husain was one of India’s most celebrated painters, often called the ‘Picasso of India’.",
  },
  {
    name: "Tyeb Mehta",
    specialty: "Modern, Abstract Expressionism",
    bio: "Tyeb Mehta’s bold compositions explore themes of human struggle and transformation through abstraction.",
  },
  {
    name: "S.H. Raza",
    specialty: "Modern, Abstract, Geometric Art",
    bio: "Sayed Haider Raza’s art blends abstraction with Indian spirituality, often symbolized through geometric shapes like the bindu.",
  },
  {
    name: "F.N. Souza",
    specialty: "Modern, Expressionism",
    bio: "Francis Newton Souza was a founding member of the Progressive Artists’ Group and known for his powerful, expressive works.",
  },
  {
    name: "Rabin Mondal",
    specialty: "Modern, Expressionist",
    bio: "Rabin Mondal’s paintings reflect the struggles and anxieties of urban existence through distorted human forms.",
  },
  {
    name: "Seema Kohli",
    specialty: "Contemporary, Mythological",
    bio: "Seema Kohli’s art celebrates feminine energy through rich symbolism, mythology, and gold-leaf detailing.",
  },
  {
    name: "Paresh Maity",
    specialty: "Contemporary, Watercolour",
    bio: "Paresh Maity is renowned for his large-scale, vivid works that capture Indian landscapes and human emotions.",
  },
  {
    name: "Laxma Goud",
    specialty: "Contemporary, Printmaking, Sculpture",
    bio: "Laxma Goud is known for his intricate line work and earthy depictions of rural life in Telangana.",
  },
  {
    name: "Atul Dodiya",
    specialty: "Contemporary, Mixed Media",
    bio: "Atul Dodiya fuses Indian cultural identity with international art movements in his versatile works.",
  },
  {
    name: "Bharti Kher",
    specialty: "Contemporary, Conceptual",
    bio: "Bharti Kher’s sculptures and installations explore identity, gender, and mythology using everyday materials.",
  },
  {
    name: "Subodh Gupta",
    specialty: "Contemporary, Sculpture, Installation",
    bio: "Subodh Gupta transforms common Indian utensils into monumental artworks symbolizing domesticity and globalism.",
  },
  {
    name: "Raja Ravi Varma",
    specialty: "Classical, Realism",
    bio: "Raja Ravi Varma is celebrated for merging Indian mythological themes with Western realism.",
  },
  {
    name: "Amrita Sher-Gil",
    specialty: "Modern, Figurative",
    bio: "Amrita Sher-Gil is often regarded as a pioneer of modern Indian art, known for her poignant portrayals of Indian women.",
  },
  {
    name: "Ram Kumar",
    specialty: "Modern, Abstract",
    bio: "Ram Kumar’s works transition from figurative to abstract, exploring solitude and urban alienation through color fields.",
  },
];

const ArtistProfile = () => {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name);
  const artist = artists.find(
    (a) => a.name.toLowerCase() === decodedName.toLowerCase()
  );

  if (!artist) {
  return (
    <div className="artist-profile">
      <div className="artist-notfound-box">
        <h2>Artist Not Found 😕</h2>
        <p>It seems the artist you’re looking for doesn’t exist or may have been removed.</p>
        <Link to="/artists" className="back-btn">
          ← Back to Artists
        </Link>
      </div>
    </div>
  );
}


  return (
    <div className="artist-profile">
      <header>
        <Link to="/" className="logo">
          ARTISAN'S GAVEL
        </Link>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/auctions">Auctions</Link></li>
          <li><Link to="/artists" className="active">Artists</Link></li>
          <li><Link to="/login">LogIn</Link></li>
        </ul>
      </header>

      <section className="artist-details">
        <div className="artist-info-card">
          <h1>{artist.name}</h1>
          <h3>{artist.specialty}</h3>
          <p>{artist.bio}</p>

          <Link to="/artists" className="back-btn">
            ← Back to Artists
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ArtistProfile;