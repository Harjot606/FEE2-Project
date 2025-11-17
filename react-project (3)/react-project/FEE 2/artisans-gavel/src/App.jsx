import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Your team's components
import Home from './components/Home.jsx';
import Articles from './components/Articles.jsx';
import Contact from './components/Contact.jsx';
import Login from './components/Login.jsx';
import Services from './components/Services.jsx';
import Review from './components/Review.jsx';
import Footer from './components/Footer.jsx';
import Gallery from './components/Gallery.jsx';
// NEW: Import the BidPage component
import BidPage from './components/BidPage.jsx';
import NotifyPage from './components/NotifyPage.jsx';
import SaleDetailsPage from './components/SaleDetailsPage.jsx';
import ArtistsGallery from './components/ArtistGallery.jsx';
import ArtistDetail from './components/ArtistDetail.jsx';
import UploadArt from './components/UploadArt.jsx';
import SubmissionSuccess from './components/SubmissionSuccess.jsx'; 

function App() {
  // NEW: State to hold the auction data, centralized in the App component
  const [auctions, setAuctions] = useState([]);

  // Mock data setup (moved here from Gallery.js)
  useEffect(() => {
    // Placeholder image URLs for mock data
    const placeholderImages = [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP5ohhFGnpwySExaWBjIVAHbmKGe5TboveRA&s", 
      "https://as1.ftcdn.net/v2/jpg/05/55/71/34/1000_F_555713423_NBCFlEgrqzGws38IbXr9MNxtYopKjUPc.jpg", 
      "https://t4.ftcdn.net/jpg/03/06/74/43/360_F_306744387_86lXeTKPKbLm5CnWTIOBBa8feNu3ulmt.jpg", 
      "https://cdn11.bigcommerce.com/s-x49po/images/stencil/1500x1500/products/7210/16173/37x24-02__37180.1506574139.JPG?c=2&imbypass=on", 
      "https://sc0.blr1.digitaloceanspaces.com/large/881646-zktvcxpppe-1528289392.jpeg", 
      "https://cdn11.bigcommerce.com/s-x49po/images/stencil/1500x1500/products/125573/292756/handmade%2Fdownscaled%2Fh_lp8wtjovnb8_2000x2000__94394.1706199274.jpg?c=2", 
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr9dsFBjJTRSofA4mm2mcybW6UgdJqFnKU6w&s", 
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwGo3agT-rc4q1RdhRSwuSQ0yWvWPcIAqc-A&s", 
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRh76OoZtLceQ-tr9-jZVB6y5cLzXbDgtZbUg&s"  
    ];

    const mockAuctions = [
      {
        id: 1, title: "Starry Night", artist: "Vincent Van Gogh", currentBid: "$2,500,000", status: "live", timeLeft: "2h 15m", image: placeholderImages[0], localImage: "art1.jpg", 
        description: "A masterpiece of post-impressionist art...", year: "1889", medium: "Oil on canvas", dimensions: "73.7 cm × 92.1 cm", provenance: "Acquired from the artist's estate, 1900", estimate: "$2,000,000 - $3,000,000"
      },
      {
        id: 2, title: "The Persistence of Memory", artist: "Salvador Dali", currentBid: "$1,800,000", status: "upcoming", startTime: "Starts in 3 days", image: placeholderImages[1], localImage: "art2.jpg", 
        description: "This iconic surrealist work features melting clocks...", year: "1931", medium: "Oil on canvas", dimensions: "24 cm × 33 cm", provenance: "Private European collection", estimate: "$1,500,000 - $2,200,000"
      },
      {
        id: 3, title: "Girl with a Pearl Earring", artist: "Johannes Vermeer", currentBid: "$3,200,000", status: "past", soldFor: "$3,500,000", image: placeholderImages[2], localImage: "art3.jpeg", 
        description: "Often referred to as the 'Mona Lisa of the North'...", year: "1665", medium: "Oil on canvas", dimensions: "44.5 cm × 39 cm", provenance: "Mauritshuis Museum collection", estimate: "$3,000,000 - $4,000,000"
      },
      {
        id: 4, title: "The Scream", artist: "Edvard Munch", currentBid: "$4,100,000", status: "live", timeLeft: "1h 30m", image: placeholderImages[3], localImage: "art4.webp", 
        description: "A representation of modern human anxiety and existential dread...", year: "1893", medium: "Tempera on cardboard", dimensions: "91 cm × 73.5 cm", provenance: "Norwegian private collection", estimate: "$3,800,000 - $4,500,000"
      },
      {
        id: 5, title: "Water Lilies", artist: "Claude Monet", currentBid: "$2,900,000", status: "upcoming", startTime: "Starts tomorrow", image: placeholderImages[4], localImage: "art5.jpg", 
        description: "From Monet's famous series painted in his garden at Giverny...", year: "1916", medium: "Oil on canvas", dimensions: "200 cm × 200 cm", provenance: "Direct from artist's family", estimate: "$2,500,000 - $3,500,000"
      },
      {
        id: 6, title: "The Night Watch", artist: "Rembrandt", currentBid: "$5,000,000", status: "past", soldFor: "$5,200,000", image: placeholderImages[5], localImage: "art6.jpg", 
        description: "One of the most famous Dutch Golden Age paintings...", year: "1642", medium: "Oil on canvas", dimensions: "363 cm × 437 cm", provenance: "Rijksmuseum deaccession", estimate: "$4,500,000 - $6,000,000"
      },
      {
        id: 7, title: "Guernica", artist: "Pablo Picasso", currentBid: "$6,800,000", status: "live", timeLeft: "4h 45m", image: placeholderImages[6], localImage: "art7.jpg", 
        description: "A powerful political statement, this monumental painting...", year: "1937", medium: "Oil on canvas", dimensions: "349 cm × 776 cm", provenance: "Museum of Modern Art, New York", estimate: "$6,000,000 - $8,000,000"
      },
      {
        id: 8, title: "The Birth of Venus", artist: "Sandro Botticelli", currentBid: "$3,700,000", status: "upcoming", startTime: "Starts in 1 week", image: placeholderImages[7], localImage: "art8.jpg", 
        description: "Depicting the goddess Venus arriving at the shore...", year: "1485", medium: "Tempera on canvas", dimensions: "172.5 cm × 278.9 cm", provenance: "Uffizi Gallery collection", estimate: "$3,200,000 - $4,000,000"
      },
      {
        id: 9, title: "American Gothic", artist: "Grant Wood", currentBid: "$1,500,000", status: "past", soldFor: "$1,600,000", image: placeholderImages[8], localImage: "art9.jpg", 
        description: "One of the most familiar images in 20th-century American art...", year: "1930", medium: "Oil on beaverboard", dimensions: "78 cm × 65.3 cm", provenance: "Art Institute of Chicago", estimate: "$1,200,000 - $1,800,000"
      }
    ];

    setAuctions(mockAuctions);
  }, []); // Run once on component mount

  return (
    <Router>
      {/* This is your shared Header.jsx */}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/services" element={<Services />} />
        <Route path="/review" element={<Review />} />
        
        {/* MODIFIED: Pass auction data state to Gallery */}
        <Route path="/gallery" element={<Gallery auctions={auctions} setAuctions={setAuctions} />} />

        {/* NEW: Route for the specific Bid Page using the auction ID */}
        <Route path="/bid/:id" element={<BidPage auctions={auctions} />} />
        
        {/* NEW: Route for the Notification Page */}
        <Route path="/notify/:id" element={<NotifyPage auctions={auctions} />} />
        
        {/* NEW: Route for the Sale Details Page */}
        <Route path="/sale-details/:id" element={<SaleDetailsPage auctions={auctions} />} />
        
        {/* NEW: Route for the Artists Gallery Page */}
        <Route path="/artists" element={<ArtistsGallery />} />
        
        {/* NEW: Route for individual Artist Detail Page */}
        <Route path="/artist/:name" element={<ArtistDetail />} />
        
        {/* NEW: Route for Upload Art Page */}
        <Route path="/upload-art" element={<UploadArt />} />
        
        {/* NEW: Route for Submission Success Page */}
        <Route path="/submission-success" element={<SubmissionSuccess />} />
      </Routes>
      
      <Footer />
    </Router>
  );
}

export default App;