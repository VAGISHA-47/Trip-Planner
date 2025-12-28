import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import AOS from 'aos';
import { destinations } from '../data/destinations';
import { testimonials } from '../data/testimonials';
import { blogs } from '../data/blogs';
import { countries } from '../data/countries';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'aos/dist/aos.css';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const popularDestinations = destinations.slice(0, 6);
  const featuredBlogs = blogs.slice(0, 3);

  const onQueryChange = (value) => {
    setQuery(value);
    if (!value) {
      setSuggestions([]);
      return;
    }
    const v = value.toLowerCase();
    const matches = countries
      .filter(c => c.name.toLowerCase().includes(v))
      .slice(0, 10);
    setSuggestions(matches);
  };

  const onSelectCountry = (name) => {
    setQuery(name);
    setSuggestions([]);
    navigate(`/packages?country=${encodeURIComponent(name)}`);
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600"
        >
          <source src="https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 data-aos="fade-up">Explore The World With Us</h1>
          <p data-aos="fade-up" data-aos-delay="200">
            Discover amazing destinations and create unforgettable memories
          </p>
          
          {/* Search Bar */}
          <div className="search-bar" data-aos="fade-up" data-aos-delay="400">
            <div className="search-field">
              <span className="search-icon">📍</span>
              <input
                type="text"
                placeholder="Search any country..."
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                aria-label="Search country"
              />
              {suggestions.length > 0 && (
                <div className="search-suggestions">
                  {suggestions.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      className="suggestion-item"
                      onClick={() => onSelectCountry(c.name)}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="search-field">
              <span className="search-icon">📅</span>
              <input type="date" />
            </div>
            <div className="search-field">
              <span className="search-icon">💰</span>
              <select>
                <option>Any Budget</option>
                <option>Under $1000</option>
                <option>$1000 - $1500</option>
                <option>Above $1500</option>
              </select>
            </div>
            <button className="search-btn">Search</button>
          </div>
        </div>
      </section>

      {/* Most Visited Destinations */}
      <section className="destinations-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Most Visited Destinations</h2>
            <p>Explore our handpicked collection of amazing travel destinations</p>
          </div>

          <div className="destinations-grid">
            {popularDestinations.map((destination, index) => (
              <div 
                key={destination.id} 
                className="destination-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="card-image">
                  <img src={destination.image} alt={destination.country} />
                  <div className="card-overlay">
                    <Link to={`/packages/${destination.id}`} className="view-details-btn">
                      View Details
                    </Link>
                  </div>
                </div>
                <div className="card-content">
                  <div className="card-tags">
                    {destination.tags.slice(0, 2).map((tag, i) => (
                      <span key={i} className="tag">{tag}</span>
                    ))}
                  </div>
                  <h3>{destination.country}</h3>
                  <p className="card-title">{destination.title}</p>
                  <div className="card-footer">
                    <div className="duration">
                      <span className="icon">⏱️</span>
                      {destination.duration}
                    </div>
                    <div className="price">${destination.price}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="view-all-container" data-aos="fade-up">
            <Link to="/packages" className="view-all-btn">View All Packages</Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>What Our Travelers Say</h2>
            <p>Real experiences from real travelers</p>
          </div>

          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="testimonials-slider"
            data-aos="fade-up"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <div className="testimonial-card">
                  <div className="stars">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i}>⭐</span>
                    ))}
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">
                    <img src={testimonial.image} alt={testimonial.name} />
                    <div>
                      <h4>{testimonial.name}</h4>
                      <p>{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="blog-preview-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2>Travel Tips & Stories</h2>
            <p>Get inspired by our latest travel blogs</p>
          </div>

          <div className="blogs-grid">
            {featuredBlogs.map((blog, index) => (
              <div 
                key={blog.id} 
                className="blog-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="blog-image">
                  <img src={blog.image} alt={blog.title} />
                  <span className="blog-category">{blog.category}</span>
                </div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="blog-date">📅 {blog.date}</span>
                    <span className="blog-author">✍️ {blog.author}</span>
                  </div>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                  <Link to="/blogs" className="read-more">Read More →</Link>
                </div>
              </div>
            ))}
          </div>

          <div className="view-all-container" data-aos="fade-up">
            <Link to="/blogs" className="view-all-btn">View All Blogs</Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section" data-aos="fade-up">
        <div className="container">
          <div className="newsletter-content">
            <h2>Subscribe to Our Newsletter</h2>
            <p>Get the latest travel deals and inspiration delivered to your inbox</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
