import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import { MapPin, Mail, ArrowRight } from 'lucide-react';
import './Footer.css';

const serviceLinks = [
  { label: 'Structural Steel Detailing', to: '/services#structural-detailing' },
  { label: 'Tekla 3D Modeling', to: '/services#tekla-modeling' },
  { label: 'Shop Drawings', to: '/services#shop-drawings' },
  { label: 'Erection Drawings', to: '/services#erection-drawings' },
  { label: 'Miscellaneous Steel', to: '/services#misc-steel' },
  { label: 'Coordination Support', to: '/services#coordination' },
];

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Industries', to: '/industries' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="footer" id="site-footer">
      {/* Pre-footer CTA */}
      <div className="footer-cta-band">
        <div className="container footer-cta-inner">
          <div className="footer-cta-content">
            <h3>Need steel detailing support for an upcoming project?</h3>
            <p>Send your drawings, models, or project requirements. SEMBADA will review your scope and discuss how we can support your detailing needs.</p>
          </div>
          <div className="footer-cta-actions">
            <Button to="/contact" variant="primary" size="lg">
              Submit Project for Review <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container">
        <div className="footer-grid">
          {/* Brand column */}
          <div className="footer-col footer-brand-col">
            <Link to="/" className="footer-logo">
              <span className="footer-logo-mark">S</span>
              <span className="footer-logo-text">SEMBADA</span>
            </Link>
            <p className="footer-description">
              SEMBADA provides offshore structural steel detailing support for fabrication and construction teams that need accurate, coordinated, and fabrication-ready deliverables.
            </p>
            <div className="footer-location">
              <MapPin size={16} />
              <span>Based in Indonesia · Serving US Clients</span>
            </div>
          </div>

          {/* Services */}
          <div className="footer-col">
            <h4 className="footer-col-title">Services</h4>
            <ul className="footer-links">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact</h4>
            <ul className="footer-links">
              <li className="footer-contact-item">
                <Mail size={16} />
                <a href="mailto:info@sembada.com">info@sembada.com</a>
              </li>
            </ul>
            <div className="footer-cta-small">
              <Button to="/contact" variant="ghost" size="sm" fullWidth>
                Request a Quote
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} SEMBADA. All rights reserved.</p>
          <p className="footer-tagline">Reliable offshore steel detailing support for US fabrication teams.</p>
        </div>
      </div>
    </footer>
  );
};
