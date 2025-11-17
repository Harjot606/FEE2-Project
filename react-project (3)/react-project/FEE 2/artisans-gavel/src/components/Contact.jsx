import React, { useState } from 'react';
import './contact.css'; // Import the scoped CSS

const Contact = () => {
    // State for the form fields
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    // State for validation errors
    const [errors, setErrors] = useState({
        name: '',
        email: ''
    });

    // State for the success message
    const [isSuccess, setIsSuccess] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
        // Clear errors when user starts typing
        if (errors[id]) {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
        // Hide success message on new input
        if (isSuccess) {
            setIsSuccess(false);
        }
    };

    // Validate the form
    const validateForm = () => {
        let valid = true;
        let newErrors = { name: '', email: '' };

        // Name validation (only letters and spaces)
        if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
            newErrors.name = "Full Name must contain only letters and spaces.";
            valid = false;
        }

        // Email validation
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!formData.email.match(emailPattern)) {
            newErrors.email = "Please enter a valid email address.";
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent form from refreshing

        if (validateForm()) {
            // In a real app, you would send formData to a server here
            console.log("Form data submitted:", formData);
            
            setIsSuccess(true); // Show success message
            setFormData({ name: '', email: '', message: '' }); // Reset form
        }
    };

    return (
        // We use "contact-page" as the main container to scope all styles
        <div className="contact-page">
            
            {/* ===== NAVBAR ADDED HERE ===== */}
            <header className="contact-navbar">
                <a href="/home" className="logo"> 
                    Artisan's Gavel 
                </a>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/services">Services</a></li>
                    <li><a href="/gallery">Gallery</a></li>
                    <li><a href="/artists">Artists</a></li>
                    <li><a href="/login">Login</a></li>
                </ul>
            </header>
            {/* ===== END OF NAVBAR ===== */}

            <div className="content">
                <h2>Contact Us</h2>
                <p>We’d love to hear from you! Whether you’re an artist looking to showcase your work, a collector interested in bidding, or simply someone who appreciates art, Artisan’s Gavel is here to help. Reach out with your questions, collaborations, or ideas.</p>
            </div>
            <div className="container">
                <div className="contactInfo">
                    <div className="box">
                        <div className="icon"><ion-icon name="location-outline"></ion-icon></div>
                        <div className="text">
                            <h3>Address</h3>
                            <p>Chitkara University<br />Rajpura, <br />55025060</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="icon"><ion-icon name="call-outline"></ion-icon></div>
                        <div className="text">
                            <h3>Phone</h3>
                            <p>+91 (000) 000-0000</p>
                        </div>
                    </div>
                    <div className="box">
                        <div className="icon"><ion-icon name="mail-outline"></ion-icon></div>
                        <div className="text">
                            <h3>Email</h3>
                            <p>contact@artisansgavel.com</p>
                        </div>
                    </div>
                    <h2 className="txt">Connect with Us</h2>
                    <ul className="sci">
                        <li><a href="#"><ion-icon name="logo-facebook"></ion-icon></a></li>
                        <li><a href="#"><ion-icon name="logo-twitter"></ion-icon></a></li>
                        <li><a href="#"><ion-icon name="logo-linkedin"></ion-icon></a></li>
                        <li><a href="#"><ion-icon name="logo-instagram"></ion-icon></a></li>
                    </ul>
                </div>

                <div className="contactForm">
                    <form id="contactForm" onSubmit={handleSubmit} noValidate>
                        <h2>Send Us a Message</h2>
                        <div className="inputBox">
                            <input 
                                type="text" 
                                id="name" 
                                required 
                                value={formData.name}
                                onChange={handleChange}
                            />
                            <span>Full Name</span>
                            <p className="error">{errors.name}</p>
                        </div>
                        <div className="inputBox">
                            <input 
                                type="text" 
                                id="email" 
                                required 
                                value={formData.email}
                                onChange={handleChange}
                            />
                            <span>Email</span>
                            <p className="error">{errors.email}</p>
                        </div>
                        <div className="inputBox">
                            <textarea 
                                id="message" 
                                required 
                                value={formData.message}
                                onChange={handleChange}
                            ></textarea>
                            <span>Your Message...</span>
                        </div>
                        <div className="inputBox">
                            <input type="submit" value="Send" />
                        </div>
                    </form>
                    {isSuccess && (
                        <div className="success-message" id="successMessage">
                            ✅ Thank you! Your feedback has been sent successfully.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Contact;