import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      name: 'Priya Sharma',
      location: 'Kerala Backwaters',
      experience: '"Travel Buddy helped me discover the hidden gems of Kerala. The personalized itinerary made my solo trip unforgettable!"'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      name: 'Rahul Verma',
      location: 'Himalayan Trek',
      experience: '"The app connected me with experienced trekkers. Travel Buddy turned my dream Himalayan adventure into reality!"'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      name: 'Anjali Patel',
      location: 'Goa Beaches',
      experience: '"Found amazing local experiences and connected with fellow travelers. Travel Buddy made my Goa trip truly special!"'
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      name: 'Arjun Kumar',
      location: 'Rajasthan Desert',
      experience: '"The smart recommendations helped me plan the perfect desert safari. Connected with amazing people along the way!"'
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      name: 'Meera Singh',
      location: 'Darjeeling Hills',
      experience: '"Travel Buddy\'s community features helped me find travel buddies for my Darjeeling trip. Made lifelong friends!"'
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      name: 'Vikram Joshi',
      location: 'Andaman Islands',
      experience: '"Discovered pristine beaches and local culture through Travel Buddy. The app\'s insights were incredibly helpful!"'
    }
  ];

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <h2>Traveler Stories</h2>
        <p className="gallery-subtitle">Real experiences from Indian travelers using Travel Buddy</p>

        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div key={item.id} className="gallery-item">
              <div className="gallery-image-container">
                <img src={item.image} alt={`${item.name} in ${item.location}`} className="gallery-image" />
                <div className="gallery-overlay">
                  <div className="gallery-content">
                    <h3>{item.name}</h3>
                    <p className="location">{item.location}</p>
                    <p className="experience">{item.experience}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
