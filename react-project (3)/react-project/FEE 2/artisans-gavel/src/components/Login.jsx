import React, { useState } from "react";
import './Login.css' // Ensure this file exists in the same directory

// Validation Helpers
const isValidGmail = (email) => /^[^\s@]+@gmail\.com$/.test(email); // Updated to check for @gmail.com

const isStrongPassword = (password) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

function Login() {
  const [isRegisterActive, setIsRegisterActive] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState(""); // Renamed from loginUsername
  const [loginPassword, setLoginPassword] = useState("");

  // Register form state
  const [regUsername, setRegUsername] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  // Switch forms handlers
  const switchToRegister = () => setIsRegisterActive(true);
  const switchToLogin = () => setIsRegisterActive(false);

  // Handle Registration
  const handleRegisterSubmit = (e) => {
    e.preventDefault();

    if (!regUsername || !regEmail || !regPassword) {
      alert("⚠ Please fill in all fields.");
      return;
    }
    if (!isValidGmail(regEmail)) { // Check specifically for Gmail
       alert("⚠ Please enter a valid Gmail address (@gmail.com).");
       return;
     }
    if (!isStrongPassword(regPassword)) {
      alert(
        "⚠ Password must be at least 8 characters long and include:\n- Uppercase letter\n- Lowercase letter\n- Number\n- Special character (@$!%*?&)"
      );
      return;
    }

    // --- Store User Data (Keeping localStorage for this version) ---
    // Check if email is already registered (simple check)
    const existingUser = localStorage.getItem("artisanUser");
    if (existingUser && JSON.parse(existingUser).email === regEmail) {
        alert("⚠ This Gmail address is already registered. Please login.");
        return;
    }
    // In a multi-user scenario, you'd need a more robust check (e.g., store users in an array or object)
    // For simplicity, this example assumes only one user can register.

    const userData = { username: regUsername, email: regEmail, password: regPassword };
    localStorage.setItem("artisanUser", JSON.stringify(userData));
    // --- End Store User Data ---


    alert("✅ Registration successful! Please login.");

    // Reset form
    setRegUsername("");
    setRegEmail("");
    setRegPassword("");
    setIsRegisterActive(false);
  };

  // Handle Login
  const handleLoginSubmit = (e) => {
    e.preventDefault();

    // Add Gmail validation check for login input
    if (!isValidGmail(loginEmail)) {
        alert("⚠ Please enter a valid Gmail address (@gmail.com) to login.");
        return;
    }

    const storedUser = JSON.parse(localStorage.getItem("artisanUser"));

    if (!storedUser) {
      alert("⚠ No user found. Please register first.");
      return;
    }

    // Check email and password
    if (loginEmail === storedUser.email && loginPassword === storedUser.password) {
      alert("✅ Login successful! Redirecting...");
      // Redirect to home page (ensure home.html exists or use React Router)
      window.location.href = "/"; // Or use navigate('/home') with React Router
    } else {
      alert("❌ Invalid Gmail or password.");
    }
  };

  return (
    <div className={`container ${isRegisterActive ? "active" : ""}`}>
      {/* LOGIN FORM */}
      <div className="form-box login">
        <form onSubmit={handleLoginSubmit}>
          <h1>Login</h1>
          <div className="input-box">
            <input
              type="email" // Change type to email
              placeholder="Email" // Update placeholder
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />
            {/* <i className="bx bxs-user"></i> */}
            <i className="bx bxs-envelope"></i> {/* Change icon */}
          </div>
          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />
            <i className="bx bxs-lock-alt"></i>
          </div>
          <div className="forgot-link">
            <a href="#">Forgot Password?</a>
          </div>
          <button type="submit" className="btn">
            Login
          </button>
          {/* Removed social login */}
          {/* <p>or login with social platforms</p>
          <div className="social-icons"> ... </div> */}
          <a href="/contact">
            <p className="contact">Contact Us</p>
          </a>
        </form>
      </div>

      {/* REGISTER FORM */}
      <div className="form-box register">
        <form onSubmit={handleRegisterSubmit}>
          <h1>Registration</h1>
          <div className="input-box">
            <input
              type="text"
              placeholder="Username" // Keep username for profile display potentially
              required
              value={regUsername}
              onChange={(e) => setRegUsername(e.target.value)}
            />
            <i className="bx bxs-user"></i>
          </div>
          <div className="input-box">
            <input
              type="email" // Type is email
              placeholder="Email" // Update placeholder
              required
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
            />
            <i className="bx bxs-envelope"></i>
          </div>
          <div className="input-box">
            <input
              type="password"
              placeholder="Password"
              required
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
            />
            <i className="bx bxs-lock-alt"></i>
          </div>
          <button type="submit" className="btn">
            Register
          </button>
          {/* Removed social login */}
          {/* <p>or register with social platforms</p>
          <div className="social-icons"> ... </div> */}
        </form>
      </div>

      {/* TOGGLE BOX */}
      {/* ... toggle box code remains the same ... */}
       <div className="toggle-box">
         <div className="toggle-panel toggle-left">
           <h1>Hello, Welcome!</h1>
           <p>Don't have an account?</p>
           <button className="btn register-btn" onClick={switchToRegister}>
             Register
           </button>
         </div>

         <div className="toggle-panel toggle-right">
           <h1>Welcome Back!</h1>
           <p>Already have an account?</p>
           <button className="btn login-btn" onClick={switchToLogin}>
             Login
           </button>
         </div>
       </div>
    </div>
  );
}

export default Login;