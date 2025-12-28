import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="contact-page">
      {/* Page Header */}
      <div className="page-header">
        <h1 data-aos="fade-down">Get in Touch</h1>
        <p data-aos="fade-up" data-aos-delay="200">
          Have questions? We'd love to hear from you. Send us a message!
        </p>
      </div>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="info-cards">
            <div className="info-card" data-aos="fade-up">
              <div className="info-icon">📍</div>
              <h3>Visit Us</h3>
              <p>123 Travel Street</p>
              <p>New York, NY 10001</p>
            </div>

            <div className="info-card" data-aos="fade-up" data-aos-delay="100">
              <div className="info-icon">📞</div>
              <h3>Call Us</h3>
              <p>+1 (555) 123-4567</p>
              <p>Mon - Fri: 9AM - 6PM</p>
            </div>

            <div className="info-card" data-aos="fade-up" data-aos-delay="200">
              <div className="info-icon">✉️</div>
              <h3>Email Us</h3>
              <p>info@wanderwave.com</p>
              <p>support@wanderwave.com</p>
            </div>

            <div className="info-card" data-aos="fade-up" data-aos-delay="300">
              <div className="info-icon">🌐</div>
              <h3>Follow Us</h3>
              <div className="social-links">
                <a href="https://facebook.com">Facebook</a>
                <a href="https://instagram.com">Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-content">
            <div className="form-info" data-aos="fade-right">
              <h2>Send Us a Message</h2>
              <p>
                Whether you have a question about packages, pricing, destinations,
                or anything else, our team is ready to answer all your questions.
              </p>
              <div className="form-features">
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <div>
                    <h4>Quick Response</h4>
                    <p>We respond within 24 hours</p>
                  </div>
                </div>
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <div>
                    <h4>Expert Advice</h4>
                    <p>Get personalized travel recommendations</p>
                  </div>
                </div>
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <div>
                    <h4>Custom Packages</h4>
                    <p>Tailored trips for your needs</p>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} data-aos="fade-left">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="booking">Booking Question</option>
                    <option value="package">Package Information</option>
                    <option value="custom">Custom Trip Request</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell us about your dream vacation..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section" data-aos="fade-up">
        <div className="container">
          <h2>Find Our Office</h2>
          <div className="map-container">
            <iframe
              title="Office Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1635345678901!5m2!1sen!2s"
              width="100%"
              height="450"
              style={{ border: 0, borderRadius: '15px' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
