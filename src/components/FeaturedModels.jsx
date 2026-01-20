import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow, Autoplay } from 'swiper/modules';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { vehicles } from '../data/vehicleData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import './FeaturedModels.css';

const FeaturedModels = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef(null);
  const [sectionRef, isVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section 
      id="models" 
      className="featured-models section"
      ref={sectionRef}
      aria-label="Featured vehicle models"
    >
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Our Lineup</span>
          <h2>Featured Models</h2>
          <p>Discover our revolutionary electric vehicles designed for the future.</p>
        </motion.div>

        <div className="models-carousel-container">
          {/* Navigation Buttons */}
          <button 
            className="carousel-nav carousel-nav-prev"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous model"
          >
            <FiChevronLeft size={24} />
          </button>
          <button 
            className="carousel-nav carousel-nav-next"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next model"
          >
            <FiChevronRight size={24} />
          </button>

          <Swiper
            modules={[Navigation, Pagination, EffectCoverflow, Autoplay]}
            effect="coverflow"
            grabCursor={true}
            centeredSlides={true}
            slidesPerView="auto"
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            className="models-swiper"
          >
            {vehicles.map((vehicle, index) => (
              <SwiperSlide key={vehicle.id} className="model-slide">
                <motion.div 
                  className="model-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="model-image-container">
                    <img 
                      src={vehicle.image} 
                      alt={`${vehicle.name} - ${vehicle.tagline}`}
                      loading="lazy"
                    />
                    <div className="model-image-overlay">
                      {/* Placeholder for video on hover */}
                    </div>
                  </div>
                  
                  <div className="model-content">
                    <span className="model-badge">New</span>
                    <h3 className="model-name">{vehicle.name}</h3>
                    <p className="model-tagline">{vehicle.tagline}</p>
                    
                    <div className="model-specs">
                      <div className="spec-item">
                        <span className="spec-value">{vehicle.specs.range}</span>
                        <span className="spec-label">Range</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-value">{vehicle.specs.acceleration}</span>
                        <span className="spec-label">0-100 km/h</span>
                      </div>
                      <div className="spec-item">
                        <span className="spec-value">{vehicle.specs.topSpeed}</span>
                        <span className="spec-label">Top Speed</span>
                      </div>
                    </div>
                    
                    <p className="model-price">{vehicle.price}</p>
                    
                    <div className="model-actions">
                      <a href="#configure" className="btn btn-primary">
                        Configure <FiArrowRight />
                      </a>
                      <a href="#explorer" className="btn btn-secondary">
                        Learn More
                      </a>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Model Details Section */}
        <motion.div 
          className="model-details"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
        >
          <div className="model-details-content">
            <h4>{vehicles[activeIndex]?.name}</h4>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Battery</span>
                <span className="detail-value">{vehicles[activeIndex]?.specs.battery}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Power</span>
                <span className="detail-value">{vehicles[activeIndex]?.specs.power}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Charging</span>
                <span className="detail-value">{vehicles[activeIndex]?.specs.charging}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedModels;
