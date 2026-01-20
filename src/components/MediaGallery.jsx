import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './MediaGallery.css';

const MediaGallery = () => {
  const [sectionRef, isVisible] = useScrollAnimation({ threshold: 0.1 });

  const galleryItems = [
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop',
      alt: 'REN Pulse exterior',
      span: 'large',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&auto=format&fit=crop',
      alt: 'Vehicle interior',
      span: 'small',
    },
    {
      type: 'video',
      src: 'https://www.w3schools.com/html/mov_bbb.mp4',
      poster: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop',
      alt: 'REN charging experience',
      span: 'small',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&auto=format&fit=crop',
      alt: 'REN Horizon on road',
      span: 'small',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&auto=format&fit=crop',
      alt: 'REN Apex sports model',
      span: 'large',
    },
    {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=600&auto=format&fit=crop',
      alt: 'Advanced dashboard technology',
      span: 'small',
    },
  ];

  return (
    <section 
      className="media-gallery section"
      ref={sectionRef}
      aria-label="Media gallery"
    >
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Gallery</span>
          <h2>Experience REN</h2>
          <p>Explore stunning visuals of our revolutionary electric vehicles.</p>
        </motion.div>

        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              className={`gallery-item ${item.span}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {item.type === 'image' ? (
                <img 
                  src={item.src} 
                  alt={item.alt}
                  loading="lazy"
                />
              ) : (
                <video
                  src={item.src}
                  poster={item.poster}
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.target.play()}
                  onMouseLeave={(e) => e.target.pause()}
                  aria-label={item.alt}
                />
              )}
              <div className="gallery-overlay">
                <span>{item.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Banner */}
        <motion.div 
          className="video-banner"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="video-banner-content">
            {/* 
              PLACEHOLDER: Add your promotional video here
              <video autoPlay muted loop playsInline>
                <source src="path/to/promo-video.mp4" type="video/mp4" />
              </video>
            */}
            <img 
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1920&auto=format&fit=crop"
              alt="REN promotional banner"
            />
            <div className="video-banner-overlay">
              <h3>The Future is Electric</h3>
              <p>Join the revolution with REN Automobiles</p>
              <a href="#models" className="btn btn-primary">
                Discover More
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MediaGallery;
