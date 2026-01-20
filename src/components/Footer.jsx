import { 
  FiFacebook, 
  FiTwitter, 
  FiInstagram, 
  FiYoutube, 
  FiLinkedin,
  FiArrowUp
} from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    vehicles: [
      { name: 'REN Pulse', href: '#models' },
      { name: 'REN Horizon', href: '#models' },
      { name: 'REN Apex', href: '#models' },
      { name: 'Compare Models', href: '#models' },
      { name: 'Certified Pre-Owned', href: '#' },
    ],
    shop: [
      { name: 'Accessories', href: '#' },
      { name: 'Apparel', href: '#' },
      { name: 'Charging', href: '#' },
      { name: 'Lifestyle', href: '#' },
    ],
    ownership: [
      { name: 'Charging Network', href: '#' },
      { name: 'Service Centers', href: '#' },
      { name: 'Warranty', href: '#' },
      { name: 'Insurance', href: '#' },
      { name: 'Financing', href: '#' },
    ],
    company: [
      { name: 'About REN', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Investor Relations', href: '#' },
      { name: 'Press', href: '#' },
      { name: 'Blog', href: '#' },
    ],
    support: [
      { name: 'Contact Us', href: '#contact' },
      { name: 'FAQ', href: '#' },
      { name: 'Find a Store', href: '#' },
      { name: 'Schedule Test Drive', href: '#configure' },
    ],
  };

  const socialLinks = [
    { icon: FiFacebook, href: '#', label: 'Facebook' },
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiInstagram, href: '#', label: 'Instagram' },
    { icon: FiYoutube, href: '#', label: 'YouTube' },
    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="footer" role="contentinfo">
      {/* Newsletter Section */}
      <div className="footer-newsletter">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h3>Stay Updated</h3>
              <p>Subscribe to receive the latest news, updates, and exclusive offers from REN Automobiles.</p>
            </div>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                required
                aria-label="Email for newsletter"
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-brand">
              <a href="#home" className="footer-logo">
                <span className="logo-text">REN</span>
                <span className="logo-subtitle">AUTOMOBILES</span>
              </a>
              <p className="footer-tagline">
                Driving the future of sustainable mobility with premium electric vehicles 
                designed for performance, luxury, and environmental responsibility.
              </p>
              <div className="footer-social">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a 
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="social-link"
                    >
                      <IconComponent size={20} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Links Columns */}
            <div className="footer-links">
              <div className="links-column">
                <h4>Vehicles</h4>
                <ul>
                  {footerLinks.vehicles.map((link) => (
                    <li key={link.name}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="links-column">
                <h4>Shop</h4>
                <ul>
                  {footerLinks.shop.map((link) => (
                    <li key={link.name}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="links-column">
                <h4>Ownership</h4>
                <ul>
                  {footerLinks.ownership.map((link) => (
                    <li key={link.name}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="links-column">
                <h4>Company</h4>
                <ul>
                  {footerLinks.company.map((link) => (
                    <li key={link.name}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="links-column">
                <h4>Support</h4>
                <ul>
                  {footerLinks.support.map((link) => (
                    <li key={link.name}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {new Date().getFullYear()} REN Automobiles. All rights reserved.
            </p>
            <div className="footer-legal">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
              <a href="#">Accessibility</a>
            </div>
            <button 
              className="back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <FiArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
