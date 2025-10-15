import React from 'react';
import Gallery from '../components/Gallery';
import '../App.css';

const GalleryPage = () => {
  return (
    <div className="page-container">
      <main>
        <section className="page-header">
          <div className="container">
            <h1>Travel Gallery</h1>
            <p>Explore stunning destinations through the eyes of our travelers</p>
          </div>
        </section>
        <Gallery />
      </main>
    </div>
  );
};

export default GalleryPage;
