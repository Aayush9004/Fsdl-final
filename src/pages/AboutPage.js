import React from 'react';
import About from '../components/About';
import '../App.css';

const AboutPage = () => {
  return (
    <div className="page-container">
      <main>
        <section className="page-header">
          <div className="container">
            <h1>About Travel Buddy</h1>
            <p>Learn more about our mission and vision</p>
          </div>
        </section>
        <About />
      </main>
    </div>
  );
};

export default AboutPage;
