import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import { destinations } from '../data/destinations';
import 'aos/dist/aos.css';
import './Packages.css';

const Packages = () => {
  const [filteredDestinations, setFilteredDestinations] = useState(destinations);
  const [filters, setFilters] = useState({
    search: '',
    priceRange: 'all',
    tag: 'all'
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  useEffect(() => {
    let filtered = destinations;

    // Search filter
    if (filters.search) {
      filtered = filtered.filter(dest =>
        dest.country.toLowerCase().includes(filters.search.toLowerCase()) ||
        dest.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Price range filter
    if (filters.priceRange !== 'all') {
      filtered = filtered.filter(dest => {
        if (filters.priceRange === 'low') return dest.price < 1000;
        if (filters.priceRange === 'medium') return dest.price >= 1000 && dest.price <= 1500;
        if (filters.priceRange === 'high') return dest.price > 1500;
        return true;
      });
    }

    // Tag filter
    if (filters.tag !== 'all') {
      filtered = filtered.filter(dest =>
        dest.tags.some(tag => tag.toLowerCase() === filters.tag.toLowerCase())
      );
    }

    setFilteredDestinations(filtered);
  }, [filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const allTags = [...new Set(destinations.flatMap(dest => dest.tags))];

  return (
    <div className="packages-page">
      {/* Page Header */}
      <div className="page-header">
        <h1 data-aos="fade-down">Travel Packages</h1>
        <p data-aos="fade-up" data-aos-delay="200">
          Explore our curated collection of amazing destinations around the world
        </p>
      </div>

      <div className="packages-container">
        {/* Filters Section */}
        <div className="filters-section" data-aos="fade-right">
          <h3>Filter Packages</h3>
          
          <div className="filter-group">
            <label>Search Destination</label>
            <input
              type="text"
              placeholder="Search by country or title..."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Price Range</label>
            <select
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            >
              <option value="all">All Prices</option>
              <option value="low">Under $1000</option>
              <option value="medium">$1000 - $1500</option>
              <option value="high">Above $1500</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <select
              value={filters.tag}
              onChange={(e) => handleFilterChange('tag', e.target.value)}
            >
              <option value="all">All Categories</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>

          <button 
            className="reset-btn"
            onClick={() => setFilters({ search: '', priceRange: 'all', tag: 'all' })}
          >
            Reset Filters
          </button>
        </div>

        {/* Packages Grid */}
        <div className="packages-content">
          <div className="results-info">
            <p>Showing {filteredDestinations.length} of {destinations.length} packages</p>
          </div>

          {filteredDestinations.length > 0 ? (
            <div className="packages-grid">
              {filteredDestinations.map((destination, index) => (
                <div
                  key={destination.id}
                  className="package-card"
                  data-aos="fade-up"
                  data-aos-delay={index * 50}
                >
                  <div className="package-image">
                    <img src={destination.image} alt={destination.country} />
                    <div className="package-overlay">
                      <Link to={`/packages/${destination.id}`} className="details-btn">
                        View Details
                      </Link>
                    </div>
                  </div>
                  <div className="package-content">
                    <div className="package-tags">
                      {destination.tags.map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>
                    <h3>{destination.country}</h3>
                    <p className="package-title">{destination.title}</p>
                    <div className="package-footer">
                      <div className="duration">
                        <span className="icon">⏱️</span>
                        {destination.duration}
                      </div>
                      <div className="price">${destination.price}</div>
                    </div>
                    <Link to={`/packages/${destination.id}`} className="book-btn">
                      Book Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results" data-aos="fade-up">
              <h3>No packages found</h3>
              <p>Try adjusting your filters to see more results</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Packages;
