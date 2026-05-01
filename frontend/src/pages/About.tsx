import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Target, Shield, Zap, Users, RefreshCw, CheckCircle2, ArrowRight } from 'lucide-react';
import './About.css';

const values = [
  { icon: <Target size={24} />, title: 'Accuracy', description: 'Every detail matters in fabrication and erection. SEMBADA prioritizes precision in models, drawings, and documentation.' },
  { icon: <Shield size={24} />, title: 'Reliability', description: 'Clients need consistent progress and clear communication. SEMBADA delivers on commitments with structured workflows.' },
  { icon: <Zap size={24} />, title: 'Practicality', description: 'Deliverables should support real fabrication workflows. SEMBADA focuses on outputs that are useful on the shop floor.' },
  { icon: <Users size={24} />, title: 'Collaboration', description: 'Good detailing requires coordination with project teams. SEMBADA works as an extension of your own team.' },
  { icon: <RefreshCw size={24} />, title: 'Continuous Improvement', description: 'The team improves processes, tools, and standards over time to deliver better results on each new project.' },
];

const About: React.FC = () => {
  return (
    <>
      <section className="page-hero" id="about-hero">
        <div className="page-hero-pattern" />
        <div className="container page-hero-content">
          <h1>An Indonesia-Based Steel Detailing Partner Serving Global Fabrication Teams</h1>
          <p className="page-hero-subtitle">SEMBADA provides structural steel detailing support for clients who need accurate, scalable, and professionally coordinated production capacity.</p>
        </div>
      </section>

      <Section id="company-story">
        <div className="story-grid">
          <div className="story-content">
            <SectionHeading title="Our Story" />
            <p className="story-text">SEMBADA was built to support fabrication and construction teams that need dependable technical detailing capacity without the overhead of expanding internal teams.</p>
            <p className="story-text">Based in Indonesia and serving mostly US clients, SEMBADA combines technical steel detailing capability with a remote collaboration mindset. We understand the documentation standards, communication expectations, and project cadence that US fabrication teams operate with.</p>
            <p className="story-text">Our approach is built around practical production: accurate models, clear drawings, structured communication, and reliable delivery.</p>
          </div>
          <div className="story-visual">
            <img src="/portfolio-1.png" alt="SEMBADA steel detailing work" loading="lazy" />
          </div>
        </div>
      </Section>

      <Section id="values-section" background="light">
        <SectionHeading title="Values that guide our work" subtitle="These principles shape how SEMBADA approaches every project and client relationship." centered />
        <div className="values-grid">
          {values.map((v) => (
            <div key={v.title} className="value-card">
              <div className="value-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="capability-section">
        <div className="capability-grid">
          <div className="capability-content">
            <SectionHeading title="Team capabilities" subtitle="Our team brings technical skill and project coordination experience to each engagement." />
            <div className="capability-list">
              {['Tekla Structures capability', 'Steel detailing workflow knowledge', 'Remote project coordination', 'Document control awareness', 'Revision management'].map((c) => (
                <div key={c} className="capability-item"><CheckCircle2 size={18} /><span>{c}</span></div>
              ))}
            </div>
            <p className="capability-note">Team member profiles and credentials can be shared upon request for specific project engagements.</p>
          </div>
          <div className="capability-visual">
            <img src="/portfolio-2.png" alt="Steel detailing work sample" loading="lazy" />
          </div>
        </div>
      </Section>

      <Section background="navy">
        <div className="text-center">
          <SectionHeading title="Want to learn more about how SEMBADA can support your team?" centered light />
          <Button to="/contact" variant="primary" size="lg">Get in Touch <ArrowRight size={18} /></Button>
        </div>
      </Section>
    </>
  );
};

export default About;
