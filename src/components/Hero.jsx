import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiChevronDown, FiPlay } from 'react-icons/fi';
import './Hero.css';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1920&auto=format&fit=crop',
      video: null,
    },
    {
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&auto=format&fit=crop',
      video: null,
    },
    {
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&auto=format&fit=crop',
      video: null,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleExploreClick = () => {
    document.getElementById('models')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero" aria-label="Hero section">
      {/* Background Slideshow */}
      <div className="hero-slideshow">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-hidden={index !== currentSlide}
          />
        ))}
        <div className="hero-overlay" />
      </div>

      {/* Video Background Placeholder */}
      <div className="hero-video-container" aria-hidden="true">
        {/* 
          PLACEHOLDER: Add your hero video here
          <video autoPlay muted loop playsInline>
            <source src="path/to/your-video.mp4" type="video/mp4" />
          </video>
        */}
      </div>

      {/* Content */}
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.span
            className="hero-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Ren Mobility
          </motion.span>
          
          <h1 className="hero-title">
            Solving the 700km{' '}
            <span className="text-gradient">Highway Challenge</span>
          </h1>
          
          <p className="hero-subtitle">
            India's First Solid-State Lithium-Sulphur Powertrain for Premium MPVs
          </p>
          
          <p className="hero-quote">
            <em>"We aren't just building an EV; we're building a primary vehicle that replaces Diesel for the Indian family."</em>
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="stat-value">680</span>
              <span className="stat-label">km Range</span>
            </div>
            <div className="hero-stat">
              <span className="stat-value">2.1</span>
              <span className="stat-label">sec 0-100</span>
            </div>
            <div className="hero-stat">
              <span className="stat-value">15</span>
              <span className="stat-label">min Charge</span>
            </div>
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={handleExploreClick}>
              Explore Models
            </button>
            <a href="#configure" className="btn btn-secondary">
              Order Now
            </a>
            <button className="btn btn-ghost hero-video-btn" aria-label="Watch video">
              <FiPlay size={20} />
              <span>Watch Film</span>
            </button>
          </div>
        </motion.div>

        {/* Slide Indicators */}
        <div className="hero-indicators" role="tablist" aria-label="Slideshow controls">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              role="tab"
              aria-selected={index === currentSlide}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.button
          className="scroll-indicator"
          onClick={handleExploreClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          aria-label="Scroll to explore"
        >
          <span>Scroll to Explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <FiChevronDown size={24} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
