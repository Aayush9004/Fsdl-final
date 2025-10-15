import React from 'react';
import { useNavigate } from 'react-router-dom';
import './About.css';

const About = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/');
  };

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <h1>About Travel Buddy</h1>
          <p className="hero-subtitle">Connecting travelers, creating memories, exploring the world together</p>
        </div>
      </div>

      <section className="about-mission">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Our Mission</h2>
              <p>
                At Travel Buddy, we believe that every journey tells a story, and every traveler deserves
                an extraordinary experience. Founded in 2025, we've been revolutionizing the way people
                discover, plan, and share their travel adventures.
              </p>
              <p>
                Our platform serves as a comprehensive travel ecosystem that empowers explorers of all
                backgrounds to venture beyond their comfort zones and create unforgettable memories.
                From solo adventurers to group travelers, we provide the tools and community needed
                to make every trip exceptional.
              </p>
            </div>
            <div className="mission-image">
              <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Mountain landscape" />
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <h2>Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🌍</div>
              <h3>Sustainability</h3>
              <p>We promote responsible tourism that respects local cultures and preserves natural environments for future generations.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Community</h3>
              <p>Building meaningful connections between travelers worldwide, fostering a supportive and inclusive global community.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>Innovation</h3>
              <p>Leveraging cutting-edge technology to simplify travel planning and enhance the overall journey experience.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Authenticity</h3>
              <p>Providing genuine, local experiences that go beyond tourist traps and connect you with the real heart of destinations.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-services">
        <div className="container">
          <h2>What We Offer</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🗺️</div>
              <h3>Destination Discovery</h3>
              <p>Explore hidden gems and popular destinations with our AI-powered recommendations tailored to your preferences and interests.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>Smart Trip Planning</h3>
              <p>Use our intelligent itinerary builder to create personalized travel plans with optimized routes, budget tracking, and real-time updates.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">👥</div>
              <h3>Travel Community</h3>
              <p>Connect with fellow travelers, join group trips, share experiences, and build lifelong friendships through our vibrant community platform.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💳</div>
              <h3>Booking & Deals</h3>
              <p>Access exclusive deals on flights, accommodations, and activities with our integrated booking system and partnership network.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📸</div>
              <h3>Photo & Memory Sharing</h3>
              <p>Document your journeys and share your favorite moments with our built-in photo gallery and social sharing features.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛡️</div>
              <h3>Safety & Support</h3>
              <p>Travel with peace of mind using our 24/7 support, emergency assistance, and comprehensive travel insurance options.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">25K+</div>
              <div className="stat-label">Active Travelers</div>
              <div className="stat-description">From over 120 countries</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">800+</div>
              <div className="stat-label">Destinations Covered</div>
              <div className="stat-description">Across 6 continents</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">150K+</div>
              <div className="stat-label">Trips Planned</div>
              <div className="stat-description">Since our launch</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4.9★</div>
              <div className="stat-label">User Satisfaction</div>
              <div className="stat-description">Based on 50K+ reviews</div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-team">
        <div className="container">
          <h2>Meet Our Team</h2>
          <p className="team-intro">A passionate group of travel enthusiasts, tech innovators, and customer experience experts dedicated to making your journeys unforgettable.</p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <img src="https://media.giphy.com/media/3o7TKz9bX9Z8LxOqI/giphy.gif" alt="CEO animated avatar" />
              </div>
              <h4>Aayush Singh</h4>
              <p className="member-role">CEO & Co-Founder</p>
              <p className="member-bio">Former travel blogger with 15+ years of industry experience.</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <img src="https://media.giphy.com/media/xT9IgzoKnwFNmISR8I/giphy.gif" alt="CTO animated avatar" />
              </div>
              <h4>Rajat Singh</h4>
              <p className="member-role">CTO & Co-Founder</p>
              <p className="member-bio">Tech entrepreneur passionate about travel technology solutions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container">
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of travelers who trust Travel Buddy for their adventures</p>
          <button className="cta-button" onClick={handleGetStarted}>Get Started Today</button>
        </div>
      </section>
    </div>
  );
};

export default About;
