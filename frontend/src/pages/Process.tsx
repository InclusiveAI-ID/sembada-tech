import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProcessStep } from '../components/cards/ProcessStep';
import { Button } from '../components/ui/Button';
import {
  Mail,
  FolderOpen,
  Video,
  Edit3,
  FileText,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import './Process.css';

const workflowSteps = [
  {
    title: 'Project Intake',
    description: 'Client sends drawings, specifications, schedules, and required deliverables.',
  },
  {
    title: 'Scope Clarification',
    description: 'SEMBADA reviews project requirements, missing information, complexity, and assumptions.',
  },
  {
    title: 'Quote and Timeline',
    description: 'SEMBADA provides a quote, estimated timeline, deliverables, and communication expectations.',
  },
  {
    title: 'Modeling and Detailing',
    description: 'SEMBADA develops the Tekla model and prepares drawings based on the agreed scope.',
  },
  {
    title: 'Coordination',
    description: 'SEMBADA handles questions, markups, revision comments, and RFIs.',
  },
  {
    title: 'Quality Review',
    description: 'Internal checking before delivery to ensure accuracy and completeness.',
  },
  {
    title: 'Delivery',
    description: 'Final deliverables are sent in agreed file formats.',
  },
  {
    title: 'Post-Delivery Support',
    description: 'SEMBADA supports reasonable revisions or follow-up clarifications based on project agreement.',
  },
];

const communicationMethods = [
  { icon: <Mail size={20} />, label: 'Email' },
  { icon: <FolderOpen size={20} />, label: 'Shared folders' },
  { icon: <Video size={20} />, label: 'Scheduled meetings' },
  { icon: <Edit3 size={20} />, label: 'Markup logs' },
  { icon: <FileText size={20} />, label: 'RFI tracking' },
  { icon: <FileText size={20} />, label: 'Drawing revision logs' },
];

const Process: React.FC = () => {
  return (
    <>
      {/* Hero */}
      <section className="page-hero" id="process-hero">
        <div className="page-hero-pattern" />
        <div className="container page-hero-content">
          <h1>A Practical Detailing Workflow Designed for Remote Collaboration</h1>
          <p className="page-hero-subtitle">
            From project intake to final deliverables, SEMBADA follows a clear process to reduce confusion, improve coordination, and keep detailing work moving.
          </p>
        </div>
      </section>

      {/* Step-by-Step Workflow */}
      <Section id="workflow-steps">
        <SectionHeading
          title="Step-by-step workflow"
          subtitle="Every project follows a structured path from initial document submission to final deliverable packages."
        />
        <div className="process-page-steps">
          {workflowSteps.map((step, index) => (
            <ProcessStep
              key={step.title}
              number={index + 1}
              title={step.title}
              description={step.description}
              isLast={index === workflowSteps.length - 1}
            />
          ))}
        </div>
        <div className="section-cta-center" style={{ marginTop: 'var(--space-10)' }}>
          <Button to="/contact" variant="primary" size="lg">
            Send Us Your Files <ArrowRight size={18} />
          </Button>
        </div>
      </Section>

      {/* Communication */}
      <Section id="communication-section" background="light">
        <SectionHeading
          title="Remote work only works when communication is clear."
          subtitle="SEMBADA values structured communication, timely updates, clear assumptions, and well-organized file exchange."
        />
        <div className="comm-grid">
          {communicationMethods.map((method) => (
            <div key={method.label} className="comm-card">
              <div className="comm-card-icon">{method.icon}</div>
              <span className="comm-card-label">{method.label}</span>
            </div>
          ))}
        </div>
        <div className="comm-details">
          <h3>What this means for your team</h3>
          <div className="comm-points">
            {[
              'Organized file sharing through established folder structures',
              'Clear assumptions documentation for every project',
              'Regular progress updates and responsive communication',
              'Markup and revision tracking across drawing sets',
              'Scheduled check-in calls when needed',
              'Timezone-aware workflow planning',
            ].map((point) => (
              <div key={point} className="comm-point">
                <CheckCircle2 size={16} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Bottom CTA */}
      <Section background="navy">
        <div className="text-center">
          <SectionHeading
            title="Ready to get started?"
            subtitle="Send your project documents and SEMBADA will walk you through the next steps."
            centered
            light
          />
          <Button to="/contact" variant="primary" size="lg">
            Request a Quote <ArrowRight size={18} />
          </Button>
        </div>
      </Section>
    </>
  );
};

export default Process;
