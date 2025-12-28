import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import AOS from 'aos';
import { destinations } from '../data/destinations';
import 'aos/dist/aos.css';
import './PackageDetails.css';

const PackageDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const destination = destinations.find(dest => dest.id === parseInt(id));

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
    window.scrollTo(0, 0);
  }, [id]);

  if (!destination) {
    return (
      <div className="package-details-page">
        <div className="not-found">
          <h2>Package Not Found</h2>
          <p>The package you're looking for doesn't exist.</p>
          <Link to="/packages" className="back-btn">Back to Packages</Link>
        </div>
      </div>
    );
  }

  const relatedPackages = destinations
    .filter(dest => dest.id !== destination.id)
    .slice(0, 3);

  return (
    <div className="package-details-page">
      {/* Hero Section */}
      <div 
        className="details-hero"
        style={{ backgroundImage: `url(${destination.image})` }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content" data-aos="fade-up">
          <button onClick={() => navigate(-1)} className="back-button">
            ← Back
          </button>
          <h1>{destination.country}</h1>
          <p>{destination.title}</p>
          <div className="hero-tags">
            {destination.tags.map((tag, i) => (
              <span key={i} className="hero-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="details-container">
        <div className="details-content">
          {/* Overview Section */}
          <section className="details-section" data-aos="fade-up">
            <h2>Overview</h2>
            <p className="description">{destination.description}</p>
          </section>

          {/* Highlights Section */}
          <section className="details-section" data-aos="fade-up" data-aos-delay="100">
            <h2>Tour Highlights</h2>
            <ul className="highlights-list">
              {destination.highlights.map((highlight, i) => (
                <li key={i}>
                  <span className="check-icon">✓</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </section>

          {/* Includes Section */}
          <section className="details-section" data-aos="fade-up" data-aos-delay="200">
            <h2>Package Includes</h2>
            <div className="includes-grid">
              {destination.includes.map((item, i) => (
                <div key={i} className="include-item">
                  <span className="include-icon">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Booking Sidebar */}
        <aside className="booking-sidebar" data-aos="fade-left">
          <div className="booking-card">
            <div className="price-section">
              <span className="price-label">Starting from</span>
              <div className="price-value">${destination.price}</div>
              <span className="price-note">per person</span>
            </div>

            <div className="duration-info">
              <span className="icon">⏱️</span>
              <span>{destination.duration}</span>
            </div>

            <div className="booking-form">
              <div className="form-group">
                <label>Select Date</label>
                <input type="date" />
              </div>

              <div className="form-group">
                <label>Number of Travelers</label>
                <select>
                  <option>1 Person</option>
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>5+ People</option>
                </select>
              </div>

              <Link to="/contact" className="book-now-btn">
                Book Now
              </Link>

              <button className="inquiry-btn">Send Inquiry</button>
            </div>

            <div className="contact-info">
              <h4>Need Help?</h4>
              <p>📞 +1 (555) 123-4567</p>
              <p>✉️ info@wanderwave.com</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Packages */}
      {relatedPackages.length > 0 && (
        <section className="related-section">
          <div className="container">
            <h2 data-aos="fade-up">You May Also Like</h2>
            <div className="related-grid">
              {relatedPackages.map((pkg, index) => (
                <Link
                  key={pkg.id}
                  to={`/packages/${pkg.id}`}
                  className="related-card"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="related-image">
                    <img src={pkg.image} alt={pkg.country} />
                  </div>
                  <div className="related-content">
                    <h3>{pkg.country}</h3>
                    <p>{pkg.title}</p>
                    <div className="related-footer">
                      <span className="related-duration">⏱️ {pkg.duration}</span>
                      <span className="related-price">${pkg.price}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default PackageDetails;
