import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiRotateCw, FiZoomIn, FiZoomOut, FiMaximize2 } from 'react-icons/fi';
import { colorOptions } from '../data/vehicleData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './ModelViewer3D.css';

const ModelViewer3D = () => {
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [rotation, setRotation] = useState(0);
  const viewerRef = useRef(null);
  const [sectionRef, isVisible] = useScrollAnimation({ threshold: 0.2 });

  useEffect(() => {
    // Simulate model loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleRotate = () => {
    setRotation((prev) => prev + 45);
  };

  return (
    <section 
      id="explorer" 
      className="model-viewer-section section"
      ref={sectionRef}
      aria-label="3D vehicle explorer"
    >
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Interactive</span>
          <h2>3D Explorer</h2>
          <p>Experience every angle of REN vehicles in stunning detail.</p>
        </motion.div>

        <div className="viewer-container">
          <motion.div 
            className="viewer-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* 3D Model Viewer Placeholder */}
            <div 
              className="model-viewer-placeholder"
              ref={viewerRef}
              style={{ 
                backgroundColor: selectedColor.hex + '15',
                transform: `rotateY(${rotation}deg)`,
              }}
            >
              {isLoading ? (
                <div className="viewer-loading">
                  <div className="loading-spinner" />
                  <span>Loading 3D Model...</span>
                </div>
              ) : (
                <div className="viewer-content">
                  {/* 
                    PLACEHOLDER: Integrate Google's model-viewer component here
                    
                    <model-viewer
                      src="path/to/your-3d-model.glb"
                      alt="REN Electric Vehicle"
                      camera-controls
                      auto-rotate
                      shadow-intensity="1"
                      exposure="0.8"
                    />
                    
                    Or use Three.js / React Three Fiber for more control
                  */}
                  <div className="placeholder-car">
                    <img 
                      src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop"
                      alt="REN Vehicle 3D Preview"
                      style={{ 
                        filter: `hue-rotate(${selectedColor.id * 30}deg)`,
                        transition: 'filter 0.5s ease'
                      }}
                    />
                    <div className="placeholder-overlay">
                      <span>3D Model Placeholder</span>
                      <p>Integrate model-viewer or Three.js here</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Viewer Controls */}
              <div className="viewer-controls">
                <button 
                  className="viewer-control-btn"
                  onClick={handleRotate}
                  aria-label="Rotate model"
                >
                  <FiRotateCw size={20} />
                </button>
                <button 
                  className="viewer-control-btn"
                  aria-label="Zoom in"
                >
                  <FiZoomIn size={20} />
                </button>
                <button 
                  className="viewer-control-btn"
                  aria-label="Zoom out"
                >
                  <FiZoomOut size={20} />
                </button>
                <button 
                  className="viewer-control-btn"
                  aria-label="Full screen"
                >
                  <FiMaximize2 size={20} />
                </button>
              </div>

              {/* Rotation Indicator */}
              <div className="rotation-indicator">
                <span>Drag to rotate</span>
              </div>
            </div>
          </motion.div>

          {/* Color Selector */}
          <motion.div 
            className="viewer-sidebar"
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="sidebar-section">
              <h4>Exterior Color</h4>
              <div className="color-options">
                {colorOptions.map((color) => (
                  <button
                    key={color.id}
                    className={`color-option ${selectedColor.id === color.id ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={selectedColor.id === color.id}
                  />
                ))}
              </div>
              <span className="selected-color-name">{selectedColor.name}</span>
            </div>

            <div className="sidebar-section">
              <h4>Quick Stats</h4>
              <div className="quick-stats">
                <div className="quick-stat">
                  <span className="qs-label">Range</span>
                  <span className="qs-value">680 km</span>
                </div>
                <div className="quick-stat">
                  <span className="qs-label">0-100 km/h</span>
                  <span className="qs-value">2.1s</span>
                </div>
                <div className="quick-stat">
                  <span className="qs-label">Top Speed</span>
                  <span className="qs-value">320 km/h</span>
                </div>
              </div>
            </div>

            <div className="sidebar-section">
              <h4>Hotspots</h4>
              <div className="hotspot-list">
                <button className="hotspot-btn">Front Design</button>
                <button className="hotspot-btn">Interior</button>
                <button className="hotspot-btn">Wheels</button>
                <button className="hotspot-btn">Charging Port</button>
              </div>
            </div>

            <a href="#configure" className="btn btn-primary viewer-cta">
              Configure This Model
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ModelViewer3D;
