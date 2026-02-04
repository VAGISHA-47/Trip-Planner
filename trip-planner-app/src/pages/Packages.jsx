import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AOS from 'aos';
import { destinations } from '../data/destinations';
import 'aos/dist/aos.css';
import './Packages.css';

const Packages = () => {
  const location = useLocation();
  const [filteredDestinations, setFilteredDestinations] = useState(destinations);
  const getInitialFilters = (search) => {
    const params = new URLSearchParams(search);
    const country = params.get('country') || '';
    const budget = params.get('budget') || 'all';
    const budgetMap = {
      'under-1000': 'low',
      '1000-1500': 'medium',
      'above-1500': 'high',
      low: 'low',
      medium: 'medium',
      high: 'high',
      all: 'all'
    };

    return {
      search: country,
      priceRange: budgetMap[budget] || 'all',
      tag: 'all'
    };
  };

  const [pendingFilters, setPendingFilters] = useState(() => getInitialFilters(location.search));
  const [appliedFilters, setAppliedFilters] = useState(() => getInitialFilters(location.search));

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  useEffect(() => {
    let filtered = destinations;
    const aliasMap = {
      uae: 'united arab emirates',
      usa: 'united states',
      uk: 'united kingdom',
      scotland: 'united kingdom',
      'czech republic': 'czechia'
    };
    const normalize = (value) => value.toLowerCase().trim();
    const buildSearchTokens = (value) => {
      if (!value) return [];
      const cleaned = normalize(value);
      const tokens = new Set([cleaned]);
      const parts = cleaned.split(',').map(p => p.trim()).filter(Boolean);
      if (parts.length > 1) {
        tokens.add(parts[parts.length - 1]);
      }
      const withAliases = Array.from(tokens).map(token => aliasMap[token] || token);
      const expanded = new Set(withAliases);
      withAliases.forEach((token) => {
        token.split('/').map(t => t.trim()).filter(Boolean).forEach(t => expanded.add(t));
      });
      return Array.from(expanded);
    };
    const searchTokens = buildSearchTokens(appliedFilters.search);

    // Search filter
    if (appliedFilters.search) {
      filtered = filtered.filter(dest => {
        const country = dest.country.toLowerCase();
        const title = dest.title.toLowerCase();
        return searchTokens.some(token =>
          country.includes(token) || title.includes(token)
        );
      });
    }

    // Price range filter
    if (appliedFilters.priceRange !== 'all') {
      filtered = filtered.filter(dest => {
        if (appliedFilters.priceRange === 'low') return dest.price < 1000;
        if (appliedFilters.priceRange === 'medium') return dest.price >= 1000 && dest.price <= 1500;
        if (appliedFilters.priceRange === 'high') return dest.price > 1500;
        return true;
      });
    }

    // Tag filter
    if (appliedFilters.tag !== 'all') {
      filtered = filtered.filter(dest =>
        dest.tags.some(tag => tag.toLowerCase() === appliedFilters.tag.toLowerCase())
      );
    }

    if (appliedFilters.search && filtered.length === 0) {
      let fallback = destinations;

      if (appliedFilters.priceRange !== 'all') {
        fallback = fallback.filter(dest => {
          if (appliedFilters.priceRange === 'low') return dest.price < 1000;
          if (appliedFilters.priceRange === 'medium') return dest.price >= 1000 && dest.price <= 1500;
          if (appliedFilters.priceRange === 'high') return dest.price > 1500;
          return true;
        });
      }

      if (appliedFilters.tag !== 'all') {
        fallback = fallback.filter(dest =>
          dest.tags.some(tag => tag.toLowerCase() === appliedFilters.tag.toLowerCase())
        );
      }

      filtered = fallback;
    }

    setFilteredDestinations(filtered);
  }, [appliedFilters]);

  useEffect(() => {
    const initial = getInitialFilters(location.search);
    setPendingFilters(initial);
    setAppliedFilters(initial);
  }, [location.search]);

  const handleFilterChange = (filterName, value) => {
    setPendingFilters(prev => ({ ...prev, [filterName]: value }));
  };

  const handleApplyFilters = () => {
    setAppliedFilters(pendingFilters);
  };

  const handleResetFilters = () => {
    const reset = { search: '', priceRange: 'all', tag: 'all' };
    setPendingFilters(reset);
    setAppliedFilters(reset);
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
              value={pendingFilters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Price Range</label>
            <select
              value={pendingFilters.priceRange}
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
              value={pendingFilters.tag}
              onChange={(e) => handleFilterChange('tag', e.target.value)}
            >
              <option value="all">All Categories</option>
              {allTags.map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>

          <button className="reset-btn" onClick={handleResetFilters}>
            Reset Filters
          </button>
          <button className="apply-btn" onClick={handleApplyFilters}>
            Apply Filters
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
