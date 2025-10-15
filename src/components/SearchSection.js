import React, { useState } from 'react';
import './SearchSection.css';
import destinationsData from '../data/destinations.json';

const SearchSection = () => {
  const [activeTab, setActiveTab] = useState('partner');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [destinationResults, setDestinationResults] = useState([]);
  const [showDestinationResults, setShowDestinationResults] = useState(false);
  const [peopleResults, setPeopleResults] = useState([]);
  const [showPeopleResults, setShowPeopleResults] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setPeopleResults([]);
      setShowPeopleResults(false);
      return;
    }

    // Find the destination that matches the search query
    const selectedDestination = destinationsData.find(destination =>
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (!selectedDestination) {
      setPeopleResults([]);
      setShowPeopleResults(false);
      return;
    }

    // Get people based on active tab
    let people = [];
    if (activeTab === 'partner') {
      people = selectedDestination.travelPartners || [];
    } else {
      people = selectedDestination.hosts || [];
    }

    // Filter by availability if date is selected
    if (selectedDate) {
      const selectedMonth = new Date(selectedDate).getMonth() + 1; // getMonth() returns 0-11
      people = people.filter(person => {
        if (!person.availability) return true;

        // Parse availability string (e.g., "April - June", "May - September")
        const availabilityMatch = person.availability.match(/(\w+)\s*-\s*(\w+)/);
        if (!availabilityMatch) return true;

        const [, startMonth, endMonth] = availabilityMatch;
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                          'July', 'August', 'September', 'October', 'November', 'December'];
        const startIndex = monthNames.indexOf(startMonth);
        const endIndex = monthNames.indexOf(endMonth);

        if (startIndex <= endIndex) {
          // Same year availability
          return selectedMonth >= startIndex + 1 && selectedMonth <= endIndex + 1;
        } else {
          // Cross-year availability (e.g., October - March)
          return selectedMonth >= startIndex + 1 || selectedMonth <= endIndex + 1;
        }
      });
    }

    setPeopleResults(people);
    setShowPeopleResults(true);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);

    if (value.trim() === '') {
      setDestinationResults([]);
      setShowDestinationResults(false);
      return;
    }

    // Real-time search as user types - search across multiple fields
    const filteredResults = destinationsData.filter(destination => {
      const searchTerm = value.toLowerCase();
      return (
        destination.name.toLowerCase().includes(searchTerm) ||
        destination.country.toLowerCase().includes(searchTerm) ||
        destination.description.toLowerCase().includes(searchTerm) ||
        destination.category.toLowerCase().includes(searchTerm) ||
        destination.highlights.some(highlight => highlight.toLowerCase().includes(searchTerm)) ||
        destination.activities.some(activity => activity.toLowerCase().includes(searchTerm))
      );
    });

    setDestinationResults(filteredResults);
    setShowDestinationResults(filteredResults.length > 0);
  };

  const handleResultClick = (destination) => {
    setSearchQuery(destination.name);
    setShowDestinationResults(false);
  };

  return (
    <section className="search-section">
      <div className="search-container">
        <h2>Find Your Perfect Travel Experience</h2>
        <p className="search-subtitle">
          Connect with travel partners and discover authentic local stays worldwide
        </p>

        <div className="search-tabs">
          <button
            className={`tab-btn ${activeTab === 'partner' ? 'active' : ''}`}
            onClick={() => setActiveTab('partner')}
          >
            Find Travel Partner
          </button>
          <button
            className={`tab-btn ${activeTab === 'host' ? 'active' : ''}`}
            onClick={() => setActiveTab('host')}
          >
            Find Local Host
          </button>
        </div>

        <div className="search-form">
          <div className="form-row">
            <label>Destination</label>
            <div className="input-container">
              <input
                type="text"
                placeholder="Where are you going?"
                className="search-input"
                value={searchQuery}
                onChange={handleInputChange}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              />
              {showDestinationResults && destinationResults.length > 0 && (
                <div className="search-results">
                  {destinationResults.map((destination) => (
                    <div
                      key={destination.id}
                      className="search-result-item"
                      onClick={() => handleResultClick(destination)}
                    >
                      <div className="result-info">
                        <h4>{destination.name}</h4>
                        <p>{destination.country} • {destination.category}</p>
                        <div className="result-rating">
                          ⭐ {destination.rating} ({destination.reviews} reviews)
                        </div>
                      </div>
                      <div className="result-price">{destination.priceRange}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="form-row">
            <label>When</label>
            <input
              type="date"
              className="search-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <button className="search-btn" onClick={handleSearch}>
            {activeTab === 'partner' ? 'Find Partners' : 'Find Hosts'}
          </button>
        </div>

        {showPeopleResults && peopleResults.length > 0 && (
          <div className="people-results">
            <h3>{activeTab === 'partner' ? 'Available Travel Partners' : 'Available Local Hosts'}</h3>
            <div className="people-grid">
              {peopleResults.map((person) => (
                <div key={person.id} className="person-card">
                  <div className="person-header">
                    <h4>{person.name}</h4>
                    <div className="person-rating">⭐ {person.rating}</div>
                  </div>
                  <div className="person-details">
                    <p><strong>From:</strong> {person.from || 'Local'}</p>
                    <p><strong>Languages:</strong> {person.languages?.join(', ') || 'English'}</p>
                    <p><strong>Specialties:</strong> {person.specialties?.join(', ') || 'Local culture'}</p>
                    <p><strong>Availability:</strong> {person.availability || 'Flexible'}</p>
                    {person.interests && (
                      <p><strong>Interests:</strong> {person.interests.join(', ')}</p>
                    )}
                    {person.travelStyle && (
                      <p><strong>Travel Style:</strong> {person.travelStyle}</p>
                    )}
                  </div>
                  <button className="contact-btn">Contact</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {showPeopleResults && peopleResults.length === 0 && (
          <div className="no-results">
            <p>No {activeTab === 'partner' ? 'travel partners' : 'local hosts'} available for this destination{selectedDate ? ' on the selected date' : ''}.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchSection;
