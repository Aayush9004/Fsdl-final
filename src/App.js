
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Profile from './components/Profile';
import SignIn from './components/SignIn';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import SignInPage from './pages/SignInPage';

function App() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const handleSignInClick = () => {
    setIsSignInOpen(true);
  };

  const handleProfileClick = () => {
    setIsProfileOpen(true);
  };

  const closeProfile = () => {
    setIsProfileOpen(false);
  };

  const closeSignIn = () => {
    setIsSignInOpen(false);
  };

  return (
    <Router>
      <div className="App">
        <Navbar onSignInClick={handleSignInClick} onProfileClick={handleProfileClick} />

        <Routes>
          <Route path="/" element={<Home onSignInClick={handleSignInClick} onProfileClick={handleProfileClick} />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/signin" element={<SignInPage />} />
        </Routes>

        <footer className="footer">
          <div className="container">
            <p>&copy; 2025 Travel Buddy. All rights reserved.</p>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
        </footer>

        <Profile isOpen={isProfileOpen} onClose={closeProfile} />
        <SignIn isOpen={isSignInOpen} onClose={closeSignIn} />
      </div>
    </Router>
  );
}

export default App;
