import { motion } from 'framer-motion';
import { 
  FiBattery, 
  FiZap, 
  FiClock, 
  FiTrendingUp,
  FiActivity,
  FiTarget
} from 'react-icons/fi';
import { techSpecs } from '../data/vehicleData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './SpecsHighlights.css';

const iconMap = {
  range: FiBattery,
  speed: FiZap,
  topspeed: FiTrendingUp,
  charging: FiClock,
  power: FiActivity,
  efficiency: FiTarget,
};

const SpecsHighlights = () => {
  const [sectionRef, isVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section 
      id="specs" 
      className="specs-section section"
      ref={sectionRef}
      aria-label="Vehicle specifications"
    >
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Performance</span>
          <h2>Unmatched Specifications</h2>
          <p>Every REN vehicle is engineered for peak performance and efficiency.</p>
        </motion.div>

        <div className="specs-grid">
          {techSpecs.map((spec, index) => {
            const IconComponent = iconMap[spec.icon] || FiZap;
            return (
              <motion.div
                key={spec.label}
                className="spec-card"
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="spec-icon">
                  <IconComponent size={28} />
                </div>
                <div className="spec-content">
                  <div className="spec-number">
                    <span className="number-value">{spec.value}</span>
                    <span className="number-unit">{spec.unit}</span>
                  </div>
                  <span className="spec-name">{spec.label}</span>
                </div>
                <div className="spec-bar">
                  <motion.div 
                    className="spec-bar-fill"
                    initial={{ width: 0 }}
                    animate={isVisible ? { width: `${Math.min(parseInt(spec.value) / 7, 100)}%` } : {}}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlight Banner */}
        <motion.div 
          className="highlight-banner"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="highlight-content">
            <div className="highlight-text">
              <h3>Industry-Leading Range</h3>
              <p>
                Our proprietary battery technology delivers up to 680 km on a single charge, 
                with ultra-fast charging capabilities that get you back on the road in minutes.
              </p>
            </div>
            <div className="highlight-stats">
              <div className="highlight-stat">
                <span className="h-stat-value">350</span>
                <span className="h-stat-unit">kW</span>
                <span className="h-stat-label">Peak Charging</span>
              </div>
              <div className="highlight-stat">
                <span className="h-stat-value">98</span>
                <span className="h-stat-unit">%</span>
                <span className="h-stat-label">Efficiency</span>
              </div>
            </div>
          </div>
          <div className="highlight-image">
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop"
              alt="REN vehicle charging at station"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Comparison Section */}
        <motion.div 
          className="comparison-section"
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
        >
          <h4>Why REN Outperforms</h4>
          <div className="comparison-grid">
            <div className="comparison-item">
              <div className="comparison-header">
                <span>Range Comparison</span>
              </div>
              <div className="comparison-bars">
                <div className="comp-bar">
                  <span className="comp-label">REN Horizon</span>
                  <div className="comp-bar-track">
                    <motion.div 
                      className="comp-bar-fill ren"
                      initial={{ width: 0 }}
                      animate={isVisible ? { width: '95%' } : {}}
                      transition={{ duration: 1, delay: 1.2 }}
                    />
                  </div>
                  <span className="comp-value">680 km</span>
                </div>
                <div className="comp-bar">
                  <span className="comp-label">Industry Avg.</span>
                  <div className="comp-bar-track">
                    <motion.div 
                      className="comp-bar-fill avg"
                      initial={{ width: 0 }}
                      animate={isVisible ? { width: '60%' } : {}}
                      transition={{ duration: 1, delay: 1.3 }}
                    />
                  </div>
                  <span className="comp-value">450 km</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecsHighlights;
