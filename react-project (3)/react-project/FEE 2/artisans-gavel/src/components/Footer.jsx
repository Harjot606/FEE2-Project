import React from 'react';
// You can create and import Footer.css if you want to style it
// import './Footer.css'; 

function Footer() {
  return (
    <footer>
      <p>&copy; {new Date().getFullYear()} Artisan's Gavel. All rights reserved.</p>
    </footer>
  );
}

export default Footer;