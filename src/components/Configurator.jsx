import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiChevronRight } from 'react-icons/fi';
import { vehicles, colorOptions, wheelOptions } from '../data/vehicleData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Configurator.css';

const Configurator = () => {
  const [selectedModel, setSelectedModel] = useState(vehicles[0]);
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [selectedWheel, setSelectedWheel] = useState(wheelOptions[0]);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    zipCode: '',
    newsletter: false,
  });
  const [sectionRef, isVisible] = useScrollAnimation({ threshold: 0.1 });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Order submitted:', { selectedModel, selectedColor, selectedWheel, formData });
    alert('Thank you for your interest! A REN representative will contact you shortly.');
  };

  const estimatedPrice = () => {
    const base = parseInt(selectedModel.price.replace(/[^0-9]/g, ''));
    const colorExtra = selectedColor.id > 2 ? 1500 : 0;
    const wheelExtra = selectedWheel.id > 1 ? 2500 : 0;
    return (base + colorExtra + wheelExtra).toLocaleString();
  };

  return (
    <section 
      id="configure" 
      className="configurator-section section"
      ref={sectionRef}
      aria-label="Vehicle configurator"
    >
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Personalize</span>
          <h2>Configure Your REN</h2>
          <p>Design your perfect electric vehicle with our intuitive configurator.</p>
        </motion.div>

        <div className="configurator-container">
          {/* Preview Area */}
          <motion.div 
            className="config-preview"
            initial={{ opacity: 0, x: -50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="preview-image-container">
              <img 
                src={selectedModel.image}
                alt={`${selectedModel.name} in ${selectedColor.name}`}
                style={{ 
                  filter: `hue-rotate(${(selectedColor.id - 1) * 50}deg)`,
                }}
              />
              <div className="preview-overlay">
                <span className="preview-model">{selectedModel.name}</span>
                <span className="preview-color">{selectedColor.name}</span>
              </div>
            </div>

            {/* Summary Card */}
            <div className="config-summary">
              <h4>Your Configuration</h4>
              <div className="summary-items">
                <div className="summary-item">
                  <span className="summary-label">Model</span>
                  <span className="summary-value">{selectedModel.name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Color</span>
                  <span className="summary-value">{selectedColor.name}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Wheels</span>
                  <span className="summary-value">{selectedWheel.name}</span>
                </div>
              </div>
              <div className="summary-total">
                <span>Estimated Price</span>
                <span className="total-price">${estimatedPrice()}</span>
              </div>
            </div>
          </motion.div>

          {/* Configuration Options */}
          <motion.div 
            className="config-options"
            initial={{ opacity: 0, x: 50 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Model Selection */}
            <div className="config-group">
              <h4>Select Model</h4>
              <div className="model-options">
                {vehicles.map((vehicle) => (
                  <button
                    key={vehicle.id}
                    className={`model-option ${selectedModel.id === vehicle.id ? 'active' : ''}`}
                    onClick={() => setSelectedModel(vehicle)}
                    aria-pressed={selectedModel.id === vehicle.id}
                  >
                    <div className="model-option-content">
                      <span className="model-option-name">{vehicle.name}</span>
                      <span className="model-option-price">{vehicle.price}</span>
                    </div>
                    {selectedModel.id === vehicle.id && (
                      <FiCheck className="check-icon" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="config-group">
              <h4>Exterior Color</h4>
              <div className="color-grid">
                {colorOptions.map((color) => (
                  <button
                    key={color.id}
                    className={`config-color ${selectedColor.id === color.id ? 'active' : ''}`}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={selectedColor.id === color.id}
                  >
                    {selectedColor.id === color.id && (
                      <FiCheck className="color-check" />
                    )}
                  </button>
                ))}
              </div>
              <span className="selected-name">{selectedColor.name}</span>
            </div>

            {/* Wheel Selection */}
            <div className="config-group">
              <h4>Wheels</h4>
              <div className="wheel-options">
                {wheelOptions.map((wheel) => (
                  <button
                    key={wheel.id}
                    className={`wheel-option ${selectedWheel.id === wheel.id ? 'active' : ''}`}
                    onClick={() => setSelectedWheel(wheel)}
                    aria-pressed={selectedWheel.id === wheel.id}
                  >
                    <img src={wheel.image} alt={wheel.name} />
                    <span>{wheel.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Order Form */}
            <div className="config-group order-form">
              <h4>Reserve Your REN</h4>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      placeholder="John"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">ZIP Code</label>
                    <input
                      type="text"
                      id="zipCode"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      placeholder="10001"
                    />
                  </div>
                </div>

                <div className="form-checkbox">
                  <input
                    type="checkbox"
                    id="newsletter"
                    name="newsletter"
                    checked={formData.newsletter}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="newsletter">
                    Keep me updated on REN news, events, and special offers
                  </label>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Reserve Now <FiChevronRight />
                </button>

                <p className="form-note">
                  By clicking Reserve Now, you agree to our Terms of Service and Privacy Policy. 
                  A $500 refundable deposit will be required.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Configurator;
