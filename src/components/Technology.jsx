import { motion } from 'framer-motion';
import { FiShield, FiCpu, FiWifi, FiStar, FiBattery, FiEye } from 'react-icons/fi';
import { features, safetyFeatures } from '../data/vehicleData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Technology.css';

const Technology = () => {
  const [sectionRef, isVisible] = useScrollAnimation({ threshold: 0.1 });
  const [safetyRef, safetyVisible] = useScrollAnimation({ threshold: 0.2 });

  const techCategories = [
    {
      icon: FiBattery,
      title: 'Energy Density',
      value: '550–600 Wh/kg',
      description: 'Industry-leading energy density for maximum range and efficiency.',
      footer: 'vs. 160 (LFP)',
    },
    {
      icon: FiShield,
      title: 'Safety Profile',
      value: 'Non-Flammable',
      description: 'Solid-state design ensures complete thermal stability.',
      footer: 'Fireproof by design',
    },
    {
      icon: FiCpu,
      title: 'Material',
      value: 'Cobalt-Free',
      description: 'Sustainable materials sourced domestically.',
      footer: 'Domestic sulphur',
    },
  ];

  return (
    <>
      {/* Technology Section */}
      <section 
        id="technology" 
        className="technology-section section"
        ref={sectionRef}
        aria-label="Technology features"
      >
        <div className="container">
          <motion.div 
            className="section-header"
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">Innovation</span>
            <h2>The Technology: SS-Li-S Breakthrough</h2>
            <p>Our proprietary sulfide-based solid electrolyte eliminates the "Polysulfide Shuttle Effect".</p>
          </motion.div>

          {/* Tech Categories Grid */}
          <div className="tech-grid">
            {techCategories.map((tech, index) => {
              const IconComponent = tech.icon;
              return (
                <motion.div
                  key={tech.title}
                  className="tech-card"
                  initial={{ opacity: 0, y: 50 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <div className="tech-card-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3>{tech.title}</h3>
                  {tech.value && <span className="tech-value">{tech.value}</span>}
                  <p>{tech.description}</p>
                  {tech.footer && <span className="tech-footer">{tech.footer}</span>}
                </motion.div>
              );
            })}
          </div>

          {/* Feature Cards */}
          <div className="features-showcase">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                className={`feature-card ${index % 2 === 1 ? 'reverse' : ''}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <div className="feature-image">
                  <img 
                    src={feature.image} 
                    alt={feature.title}
                    loading="lazy"
                  />
                </div>
                <div className="feature-content">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#explorer" className="feature-link">
                    Explore More
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section 
        id="features" 
        className="safety-section section"
        ref={safetyRef}
        aria-label="Safety features"
      >
        <div className="container">
          <div className="safety-content">
            <motion.div 
              className="safety-text"
              initial={{ opacity: 0, x: -50 }}
              animate={safetyVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="section-label">Safety First</span>
              <h2>Intelligent Safety: Level 2.5+ ADAS</h2>
              <p className="safety-subheading">
                4D Imaging Radar + Night Vision Assist
              </p>

              <div className="safety-features-grid">
                {safetyFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    className="safety-feature"
                    initial={{ opacity: 0, y: 20 }}
                    animate={safetyVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <div className="safety-icon">
                      <FiShield size={20} />
                    </div>
                    <div>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="safety-visual"
              initial={{ opacity: 0, x: 50 }}
              animate={safetyVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="safety-image">
                <img 
                  src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&auto=format&fit=crop"
                  alt="REN vehicle safety technology"
                  loading="lazy"
                />
                <div className="safety-badge">
                  <FiEye size={24} />
                  <span>4D Imaging Radar</span>
                </div>
              </div>
              <p className="safety-caption">
                Split-screen concept: "Human Vision" vs "REN AI Vision" (obstacles highlighted)
              </p>
              <div className="safety-stats">
                <div className="safety-stat">
                  <span className="ss-value">5</span>
                  <span className="ss-label">Star Safety Rating</span>
                </div>
                <div className="safety-stat">
                  <span className="ss-value">12</span>
                  <span className="ss-label">Airbag System</span>
                </div>
                <div className="safety-stat">
                  <span className="ss-value">360°</span>
                  <span className="ss-label">Sensor Coverage</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Technology;
