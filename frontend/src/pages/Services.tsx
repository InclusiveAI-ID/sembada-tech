import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import {
  PenTool,
  Box,
  FileText,
  Layers,
  Wrench,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import './Services.css';

interface ServiceDetail {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  deliverables: string[];
}

const serviceDetails: ServiceDetail[] = [
  {
    id: 'structural-detailing',
    icon: <PenTool size={28} />,
    title: 'Structural Steel Detailing',
    description:
      'SEMBADA prepares detailed steel documentation based on project drawings and requirements, helping fabrication teams produce, assemble, and erect steel components more efficiently.',
    deliverables: [
      'Assembly drawings',
      'Single-part drawings',
      'Erection drawings',
      'Anchor bolt plans',
      'Material lists',
      'Revision updates',
    ],
  },
  {
    id: 'tekla-modeling',
    icon: <Box size={28} />,
    title: 'Tekla 3D Modeling',
    description:
      'SEMBADA uses Tekla-based modeling workflows to create coordinated 3D steel models that support drawing production, clash review, quantities, and fabrication documentation.',
    deliverables: [
      'Tekla model',
      'IFC export',
      'Model-based coordination files',
      'Drawing outputs',
      'Reports',
    ],
  },
  {
    id: 'shop-drawings',
    icon: <FileText size={28} />,
    title: 'Shop Drawings',
    description:
      'Create fabrication-ready shop drawings that communicate dimensions, part information, welds, bolts, marks, and fabrication details clearly.',
    deliverables: [
      'Assembly drawings',
      'Part drawings',
      'Bolt lists',
      'Weld information',
      'Material references',
      'Revision markups',
    ],
  },
  {
    id: 'erection-drawings',
    icon: <Layers size={28} />,
    title: 'Erection Drawings',
    description:
      'Prepare erection drawings to support field installation and coordination.',
    deliverables: [
      'Erection plans',
      'Elevations',
      'Section views',
      'Grid references',
      'Member marks',
      'Connection references',
      'Anchor bolt layouts',
    ],
  },
  {
    id: 'misc-steel',
    icon: <Wrench size={28} />,
    title: 'Miscellaneous Steel Detailing',
    description:
      'Detailing support for miscellaneous steel components including access structures, platforms, and architectural metalwork.',
    deliverables: [
      'Stairs',
      'Ladders',
      'Handrails',
      'Guardrails',
      'Platforms',
      'Canopies',
      'Brackets',
      'Supports',
    ],
  },
  {
    id: 'coordination',
    icon: <RefreshCw size={28} />,
    title: 'Coordination and Revision Support',
    description:
      'Support markups, RFIs, design changes, and model/drawing revisions throughout the project lifecycle.',
    deliverables: [
      'Comment response tracking',
      'Drawing revisions',
      'Model updates',
      'Coordination issue resolution',
      'Revised deliverable packages',
    ],
  },
];

const Services: React.FC = () => {
  return (
    <>
      {/* Hero */}
      <section className="page-hero" id="services-hero">
        <div className="page-hero-pattern" />
        <div className="container page-hero-content">
          <h1>Structural Steel Detailing Services for Fabricators, Contractors, and Engineering Teams</h1>
          <p className="page-hero-subtitle">
            From Tekla modeling to shop drawings and erection drawings, SEMBADA provides detailing support designed to help steel projects move from design intent to fabrication-ready execution.
          </p>
          <Button to="/contact" variant="primary" size="lg">
            Request a Quote <ArrowRight size={18} />
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      {serviceDetails.map((service, index) => (
        <Section
          key={service.id}
          id={service.id}
          background={index % 2 === 0 ? 'white' : 'light'}
        >
          <div className="service-detail-row">
            <div className="service-detail-icon-col">
              <div className="service-detail-icon">{service.icon}</div>
            </div>
            <div className="service-detail-content">
              <h2 className="service-detail-title">{service.title}</h2>
              <p className="service-detail-desc">{service.description}</p>
              <div className="service-deliverables">
                <h4 className="deliverables-heading">Deliverables may include:</h4>
                <ul className="deliverables-list">
                  {service.deliverables.map((d) => (
                    <li key={d}>
                      <CheckCircle2 size={16} />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>
      ))}

      {/* Bottom CTA */}
      <Section background="navy">
        <div className="text-center">
          <SectionHeading
            title="Need detailing support for your next project?"
            subtitle="Send your project documents and SEMBADA will review scope, timeline, and deliverables."
            centered
            light
          />
          <Button to="/contact" variant="primary" size="lg">
            Submit Project for Review <ArrowRight size={18} />
          </Button>
        </div>
      </Section>
    </>
  );
};

export default Services;
