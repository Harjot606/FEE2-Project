import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FiUser } from "react-icons/fi";
import "./UploadArt.css";

const UploadArt = () => {
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    artistName: "",
    artworkTitle: "",
    category: "",
    description: "",
    estimatedValue: "",
  });

  const navigate = useNavigate();

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle file uploads
  const handleFiles = (files) => {
    const fileArray = Array.from(files); // covert into js array
    const imagePreviews = fileArray.map((file) => URL.createObjectURL(file));// that your browser can use to display that image without uploading it to a server temporary preview URLs
    setImages(imagePreviews);
  };

  // Handle drag/drop or input
  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);//dataTransfer is a property of the drag/drop event that holds the dropped items
  };

  const handleFileInput = (e) => {
    handleFiles(e.target.files);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const query = new URLSearchParams({
      artist: formData.artistName,
      title: formData.artworkTitle,
      category: formData.category,
    }).toString();

    navigate(`/submission-success?${query}`);
  };

  return (
    <div>
      {/* 🟣 Header Section */}
      <header className="upload-header">
        <Link to="/" className="logo">ARTISAN'S GAVEL</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/upload-art" className="active">Auctions</Link>
          <Link to="/artists">Artists</Link>
          <Link to="/login" className="login-icon"><FiUser /></Link>
        </nav>
      </header>


      {/* 🟣 Centered Upload Section */}
      <div className="upload-page">
        <div className="upload-container">
          <h2>Submit Your Art for Auction</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Artist Name</label>
              <input
                type="text"
                name="artistName"
                value={formData.artistName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Artwork Title</label>
              <input
                type="text"
                name="artworkTitle"
                value={formData.artworkTitle}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="painting">Painting</option>
                <option value="sculpture">Sculpture</option>
                <option value="photography">Photography</option>
                <option value="digital-art">Digital Art</option>
                <option value="mixed-media">Mixed Media</option>
              </select>
            </div>

            <div className="form-group">
              <label>Artwork Description</label>
              <textarea
                name="description"
                rows="5"
                value={formData.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Estimated Value (INR)</label>
              <input
                type="number"
                name="estimatedValue"
                value={formData.estimatedValue}
                onChange={handleChange}
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Upload Images</label>
              <div
                className="drop-zone"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
              >
                <p>Drag & Drop your images here or click to browse</p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileInput}
                />
              </div>

              <div className="preview-area">
                {images.map((src, index) => (
                  <img
                    key={index}
                    src={src}
                    alt="preview"
                    className="preview-image"
                  />
                ))}
              </div>
            </div>

            <button type="submit" className="submit-btn">
              Submit for Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UploadArt;