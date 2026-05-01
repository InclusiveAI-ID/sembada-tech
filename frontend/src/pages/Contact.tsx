import React, { useState } from 'react';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Mail, MapPin, Upload, CheckCircle2 } from 'lucide-react';
import './Contact.css';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '', company: '', email: '', phone: '', location: '',
    projectType: '', services: '', tonnage: '', deadline: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <section className="page-hero" id="contact-hero">
        <div className="page-hero-pattern" />
        <div className="container page-hero-content">
          <h1>Send Your Project Documents. Get Reliable Steel Detailing Support.</h1>
          <p className="page-hero-subtitle">Share your drawings, models, project scope, and target deadline. SEMBADA will review your requirements and respond with next steps.</p>
        </div>
      </section>

      <Section id="contact-form-section">
        <div className="contact-grid">
          <div className="contact-form-container">
            {submitted ? (
              <div className="form-success">
                <CheckCircle2 size={48} />
                <h3>Submission received</h3>
                <p>Thank you for your interest. Our team will review your project details and respond with next steps.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" id="contact-form">
                <h2 className="form-title">Submit Project for Review</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name *</label>
                    <input type="text" id="fullName" name="fullName" required value={formData.fullName} onChange={handleChange} placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="company">Company Name *</label>
                    <input type="text" id="company" name="company" required value={formData.company} onChange={handleChange} placeholder="Your company" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Work Email *</label>
                    <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange} placeholder="you@company.com" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="location">Location (Country / State)</label>
                    <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Texas, USA" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="projectType">Project Type</label>
                    <select id="projectType" name="projectType" value={formData.projectType} onChange={handleChange}>
                      <option value="">Select project type</option>
                      <option value="commercial">Commercial Structure</option>
                      <option value="industrial">Industrial Facility</option>
                      <option value="warehouse">Warehouse</option>
                      <option value="platform">Platform / Stairs / Access</option>
                      <option value="misc">Miscellaneous Steel</option>
                      <option value="retrofit">Retrofit / Modification</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="services">Required Services</label>
                    <select id="services" name="services" value={formData.services} onChange={handleChange}>
                      <option value="">Select service needed</option>
                      <option value="detailing">Structural Steel Detailing</option>
                      <option value="modeling">Tekla 3D Modeling</option>
                      <option value="shop">Shop Drawings</option>
                      <option value="erection">Erection Drawings</option>
                      <option value="misc">Miscellaneous Steel Detailing</option>
                      <option value="coordination">Coordination & Revision Support</option>
                      <option value="multiple">Multiple Services</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="tonnage">Estimated Project Size / Tonnage</label>
                    <input type="text" id="tonnage" name="tonnage" value={formData.tonnage} onChange={handleChange} placeholder="e.g. 200 tons" />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="deadline">Desired Deadline</label>
                  <input type="text" id="deadline" name="deadline" value={formData.deadline} onChange={handleChange} placeholder="e.g. 6 weeks from start" />
                </div>
                <div className="form-group">
                  <label htmlFor="file-upload">Upload Project Files</label>
                  <div className="file-upload-area" id="file-upload">
                    <Upload size={24} />
                    <p>Drag & drop files here, or click to browse</p>
                    <span className="file-upload-hint">Upload drawings, models, sketches, or project requirements.</span>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} placeholder="Tell us about your project, timeline, and specific requirements..." />
                </div>
                <p className="form-privacy">Your project files will be used only for scope review and detailing discussion.</p>
                <Button type="submit" variant="primary" size="lg" fullWidth>Submit Project for Review</Button>
              </form>
            )}
          </div>

          <div className="contact-sidebar">
            <div className="sidebar-card">
              <h3>Contact Information</h3>
              <div className="sidebar-items">
                <div className="sidebar-item">
                  <Mail size={18} />
                  <div>
                    <span className="sidebar-label">Email</span>
                    <a href="mailto:info@sembada.com">info@sembada.com</a>
                  </div>
                </div>
                <div className="sidebar-item">
                  <MapPin size={18} />
                  <div>
                    <span className="sidebar-label">Location</span>
                    <span>Indonesia</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="sidebar-card">
              <h3>What to send</h3>
              <ul className="sidebar-checklist">
                {['Structural drawings', 'Architectural drawings', 'Specifications', 'Connection details', 'Existing Tekla models', 'Project schedules', 'Scope notes or RFIs'].map((item) => (
                  <li key={item}><CheckCircle2 size={16} /><span>{item}</span></li>
                ))}
              </ul>
            </div>

            <div className="sidebar-card sidebar-card-accent">
              <h3>Serving</h3>
              <p>Mostly US clients — steel fabricators, structural steel contractors, construction companies, and engineering firms.</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Contact;
