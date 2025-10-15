import React from 'react';
import '../App.css';

const Destinations = () => {
  return (
    <div className="page-container">
      <main>
        <section className="page-header">
          <div className="container">
            <h1>Popular Destinations</h1>
            <p>Explore the world's most amazing travel destinations</p>
          </div>
        </section>

        <section className="destinations">
          <div className="container">
            <div className="destinations-grid">
              <div className="destination-card">
                <img src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Tokyo skyline" className="destination-image" />
                <h3>Tokyo, Japan</h3>
                <p>Experience the blend of tradition and modernity in the bustling capital.</p>
              </div>
              <div className="destination-card">
                <img src="https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Eiffel Tower in Paris" className="destination-image" />
                <h3>Paris, France</h3>
                <p>Discover the city of love with its iconic landmarks and romantic atmosphere.</p>
              </div>
              <div className="destination-card">
                <img src="https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Bali beach" className="destination-image" />
                <h3>Bali, Indonesia</h3>
                <p>Relax on pristine beaches and explore ancient temples in this tropical paradise.</p>
              </div>
              <div className="destination-card">
                <img src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="New York City skyline" className="destination-image" />
                <h3>New York City, USA</h3>
                <p>The city that never sleeps - experience the energy of the Big Apple.</p>
              </div>
              <div className="destination-card">
                <img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Santorini sunset" className="destination-image" />
                <h3>Santorini, Greece</h3>
                <p>Watch breathtaking sunsets over the Aegean Sea from white-washed cliffs.</p>
              </div>
              <div className="destination-card">
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Swiss Alps" className="destination-image" />
                <h3>Swiss Alps, Switzerland</h3>
                <p>Experience stunning mountain landscapes and pristine alpine villages.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Destinations;
