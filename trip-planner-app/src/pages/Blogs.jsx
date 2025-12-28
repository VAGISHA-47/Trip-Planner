import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import AOS from 'aos';
import { blogs } from '../data/blogs';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'aos/dist/aos.css';
import './Blogs.css';

const Blogs = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const categories = [...new Set(blogs.map(blog => blog.category))];

  return (
    <div className="blogs-page">
      {/* Page Header */}
      <div className="page-header">
        <h1 data-aos="fade-down">Travel Blogs & Stories</h1>
        <p data-aos="fade-up" data-aos-delay="200">
          Get inspired by travel tips, guides, and real experiences from around the world
        </p>
      </div>

      {/* Featured Blog Slider */}
      <section className="featured-blogs">
        <div className="container">
          <h2 data-aos="fade-up">Featured Stories</h2>
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="blogs-slider"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {blogs.map((blog) => (
              <SwiperSlide key={blog.id}>
                <div className="blog-slide-card">
                  <div className="blog-slide-image">
                    <img src={blog.image} alt={blog.title} />
                    <span className="blog-category-tag">{blog.category}</span>
                  </div>
                  <div className="blog-slide-content">
                    <div className="blog-meta">
                      <span className="blog-date">📅 {blog.date}</span>
                      <span className="blog-author">✍️ {blog.author}</span>
                    </div>
                    <h3>{blog.title}</h3>
                    <p>{blog.excerpt}</p>
                    <button className="read-more-btn">Read Full Article →</button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* All Blogs Grid */}
      <section className="all-blogs">
        <div className="container">
          <h2 data-aos="fade-up">All Articles</h2>
          
          {/* Category Filter */}
          <div className="category-filter" data-aos="fade-up" data-aos-delay="100">
            <button className="category-btn active">All</button>
            {categories.map((category, index) => (
              <button key={index} className="category-btn">{category}</button>
            ))}
          </div>

          <div className="blogs-grid">
            {blogs.map((blog, index) => (
              <article
                key={blog.id}
                className="blog-article"
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <div className="article-image">
                  <img src={blog.image} alt={blog.title} />
                  <span className="article-category">{blog.category}</span>
                </div>
                <div className="article-content">
                  <div className="article-meta">
                    <span>📅 {blog.date}</span>
                    <span>✍️ {blog.author}</span>
                  </div>
                  <h3>{blog.title}</h3>
                  <p>{blog.excerpt}</p>
                  <button className="article-btn">Continue Reading →</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="blog-newsletter" data-aos="fade-up">
        <div className="container">
          <div className="newsletter-box">
            <h2>Never Miss a Story</h2>
            <p>Subscribe to get the latest travel tips and inspiration</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blogs;
