import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Building2, Factory, Warehouse, Layers, Wrench, RefreshCw, ArrowRight } from 'lucide-react';
import './Industries.css';

const industries = [
  {
    icon: <Building2 size={28} />,
    title: 'Commercial Structures',
    description: 'Detailing support for commercial steel frame buildings including office buildings, retail spaces, multi-story structures, and mixed-use facilities. Services include Tekla modeling, shop drawings, erection drawings, and coordination support.',
  },
  {
    icon: <Factory size={28} />,
    title: 'Industrial Facilities',
    description: 'Steel detailing for industrial structures including processing plants, manufacturing facilities, equipment support steel, and heavy industrial frameworks. Support for complex connections and large-scale structural elements.',
  },
  {
    icon: <Warehouse size={28} />,
    title: 'Warehouses and Storage Buildings',
    description: 'Detailing for warehouse structural steel including portal frames, bracing systems, secondary steel, mezzanines, and associated structural components.',
  },
  {
    icon: <Layers size={28} />,
    title: 'Platforms, Stairs, and Access Structures',
    description: 'Detailed drawings and models for access platforms, stair towers, walkways, ladders, caged ladders, handrails, and guardrail systems commonly found in industrial and commercial projects.',
  },
  {
    icon: <Wrench size={28} />,
    title: 'Miscellaneous Steel',
    description: 'Detailing for miscellaneous steel including canopies, brackets, pipe supports, equipment frames, embed plates, angle supports, and other non-primary structural elements.',
  },
  {
    icon: <RefreshCw size={28} />,
    title: 'Retrofit and Modification Projects',
    description: 'Support for steel modifications, reinforcement detailing, and retrofit projects that require careful coordination with existing conditions and as-built documentation.',
  },
];

const Industries: React.FC = () => {
  return (
    <>
      <section className="page-hero" id="industries-hero">
        <div className="page-hero-pattern" />
        <div className="container page-hero-content">
          <h1>Steel Detailing Support Across Commercial, Industrial, and Miscellaneous Steel Projects</h1>
          <p className="page-hero-subtitle">Project types we can support with Tekla-based steel detailing, shop drawings, erection drawings, and coordination services.</p>
        </div>
      </section>

      <Section id="industry-list">
        <div className="industry-type-grid">
          {industries.map((ind) => (
            <div key={ind.title} className="industry-type-card">
              <div className="industry-type-icon">{ind.icon}</div>
              <h2 className="industry-type-title">{ind.title}</h2>
              <p className="industry-type-desc">{ind.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="navy">
        <div className="text-center">
          <SectionHeading title="Have a project that needs detailing support?" subtitle="Send us your drawings and project scope. SEMBADA will review and provide next steps." centered light />
          <Button to="/contact" variant="primary" size="lg">Request a Quote <ArrowRight size={18} /></Button>
        </div>
      </Section>
    </>
  );
};

export default Industries;
