import React from 'react';
import '../App.css';
import SearchSection from '../components/SearchSection';

const Home = () => {
  return (
    <div className="page-container">
      <main>
        {/* Hero Section */}
        <section id="home" className="hero">
          <div className="hero-content">
            <h1>Discover Your Next Adventure</h1>
            <p>Your companion for discovering new destinations, planning trips, and connecting with fellow travelers.</p>
            <a href="#search" className="cta-button">Get Started</a>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Beautiful mountain landscape" className="hero-main-image" />
          </div>
        </section>

        {/* Search Section */}
        <div id="search">
          <SearchSection />
        </div>

        {/* Why Travel Buddy Section */}
        <section id="features" className="features">
          <div className="container">
            <h2>Why Travel Buddy?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🌍</div>
                <h3>Discover Destinations</h3>
                <p>Find and share amazing travel destinations from around the world.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">📅</div>
                <h3>Smart Itineraries</h3>
                <p>Plan your trips with intelligent suggestions and personalized recommendations.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">👥</div>
                <h3>Connect with Explorers</h3>
                <p>Join a vibrant community of travelers and share your experiences.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3>Personalized Tips</h3>
                <p>Get tailored recommendations based on your preferences and past trips.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
