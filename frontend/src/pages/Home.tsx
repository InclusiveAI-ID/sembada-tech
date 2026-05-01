import React from 'react';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceCard } from '../components/cards/ServiceCard';
import { ProcessStep } from '../components/cards/ProcessStep';
import { PortfolioCard } from '../components/cards/PortfolioCard';
import { FAQAccordion } from '../components/cards/FAQAccordion';
import {
  PenTool,
  Box,
  FileText,
  Layers,
  Link2,
  ClipboardList,
  RefreshCw,
  Settings,
  Globe,
  Monitor,
  Target,
  Users,
  MessageSquare,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Clock,
  UserX,
  BarChart3,
} from 'lucide-react';
import './Home.css';

const services = [
  {
    icon: <PenTool size={22} />,
    title: 'Structural Steel Detailing',
    description: 'Detailed steel documentation based on project drawings and requirements, supporting fabrication and erection workflows.',
  },
  {
    icon: <Box size={22} />,
    title: 'Tekla 3D Modeling',
    description: 'Coordinated 3D steel models using Tekla-based workflows for drawing production, clash review, and fabrication documentation.',
  },
  {
    icon: <FileText size={22} />,
    title: 'Shop Drawings',
    description: 'Fabrication-ready shop drawings communicating dimensions, part information, welds, bolts, marks, and fabrication details.',
  },
  {
    icon: <Layers size={22} />,
    title: 'Erection Drawings',
    description: 'Erection drawings to support field installation and coordination, including plans, elevations, and section views.',
  },
  {
    icon: <Link2 size={22} />,
    title: 'Connection Detailing Support',
    description: 'Support for connection detailing including bolt patterns, weld details, and fabrication-relevant connection information.',
  },
  {
    icon: <ClipboardList size={22} />,
    title: 'Material Takeoff / BOM Support',
    description: 'Material lists, bolt reports, and bill of materials to support procurement and fabrication planning.',
  },
  {
    icon: <RefreshCw size={22} />,
    title: 'Revision & Coordination Support',
    description: 'Support for markups, RFIs, design changes, and model/drawing revisions throughout the project lifecycle.',
  },
  {
    icon: <Settings size={22} />,
    title: 'As-Built / Model Update Support',
    description: 'Model and drawing updates to reflect as-built conditions and field modifications.',
  },
];

const whySembada = [
  {
    icon: <Globe size={22} />,
    title: 'Offshore efficiency without sacrificing coordination',
    description: 'Leverage cost-effective offshore production with structured communication and clear project protocols designed for remote collaboration.',
  },
  {
    icon: <Monitor size={22} />,
    title: 'Tekla-based detailing capability',
    description: 'SEMBADA uses Tekla Structures as the primary modeling and detailing platform, delivering model-based outputs that align with fabrication needs.',
  },
  {
    icon: <Target size={22} />,
    title: 'Clear deliverables for fabrication teams',
    description: 'Every output is focused on what fabrication teams need: accurate shop drawings, organized erection plans, and well-structured documentation.',
  },
  {
    icon: <Users size={22} />,
    title: 'Flexible support for project peaks',
    description: 'Scale your detailing capacity up or down based on project volume, without the overhead of hiring and training full-time staff.',
  },
  {
    icon: <MessageSquare size={22} />,
    title: 'Communication designed for remote collaboration',
    description: 'Structured updates, organized file exchange, clear assumptions documentation, and responsive communication across time zones.',
  },
  {
    icon: <Zap size={22} />,
    title: 'Detail-oriented production mindset',
    description: 'A team that understands fabrication requirements and focuses on delivering drawings that are practical, accurate, and production-ready.',
  },
];

const processSteps = [
  {
    title: 'Submit project documents',
    description: 'Client sends design drawings, models, sketches, RFIs, and project scope.',
  },
  {
    title: 'Scope review and quote',
    description: 'SEMBADA reviews complexity, timeline, deliverables, and project requirements.',
  },
  {
    title: 'Tekla modeling and detailing',
    description: 'SEMBADA creates or updates the steel model and prepares detailing outputs.',
  },
  {
    title: 'Coordination and revisions',
    description: 'SEMBADA handles comments, markups, RFIs, and revision cycles.',
  },
  {
    title: 'Final deliverables',
    description: 'Client receives shop drawings, erection drawings, reports, and agreed project files.',
  },
];

const portfolioItems = [
  {
    imageSrc: '/portfolio-1.png',
    projectType: 'Commercial Steel Frame',
    scope: 'Tekla modeling, shop drawings, erection drawings',
    deliverables: 'Assembly drawings, part drawings, anchor bolt plan',
  },
  {
    imageSrc: '/portfolio-2.png',
    projectType: 'Industrial Access Platform',
    scope: 'Stairs, handrails, platform steel detailing',
    deliverables: 'Shop drawings, BOM, erection plans',
  },
  {
    imageSrc: '/portfolio-3.png',
    projectType: 'Warehouse Structural Steel',
    scope: 'Main frame and secondary steel detailing',
    deliverables: 'Fabrication drawings and coordination revisions',
  },
];

const faqItems = [
  {
    question: 'What does SEMBADA do?',
    answer: 'SEMBADA provides steel / structural detailing services, helping clients turn structural project inputs into fabrication-ready drawings, models, and related deliverables.',
  },
  {
    question: 'Does SEMBADA work with US clients?',
    answer: 'Yes. SEMBADA is based in Indonesia and serves mostly US clients, especially teams needing reliable offshore steel detailing support.',
  },
  {
    question: 'What software does SEMBADA use?',
    answer: "SEMBADA's workflow can include Tekla Structures and related model/drawing deliverables. Final software details should be confirmed based on each project.",
  },
  {
    question: 'What files should we send for a quote?',
    answer: 'Clients can send structural drawings, architectural drawings, specifications, sketches, connection requirements, existing models, schedules, and any relevant project notes.',
  },
  {
    question: 'Does SEMBADA provide engineering design?',
    answer: 'SEMBADA is a detailing service provider. Engineering responsibility remains with the project\'s licensed engineer unless otherwise stated.',
  },
  {
    question: 'Can SEMBADA support rush projects?',
    answer: 'SEMBADA may support urgent timelines depending on project complexity, team availability, and deliverables required.',
  },
  {
    question: 'Can SEMBADA handle revisions?',
    answer: 'Yes. SEMBADA can support revision cycles, markups, coordination comments, and model/drawing updates based on project agreement.',
  },
  {
    question: 'What deliverables can SEMBADA provide?',
    answer: 'Possible deliverables include Tekla models, shop drawings, erection drawings, anchor bolt plans, assembly drawings, single-part drawings, material lists, and related files.',
  },
];

const industryTypes = [
  'Commercial buildings',
  'Industrial structures',
  'Warehouses',
  'Platforms and stairs',
  'Miscellaneous steel',
  'Structural frames',
  'Pipe supports',
  'Canopies',
  'Access structures',
  'Retrofit / modification projects',
];

const Home: React.FC = () => {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero" id="hero-section">
        <div className="hero-bg-overlay" />
        <div className="hero-grid-pattern" />
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <Shield size={14} />
              Indonesia-Based · US-Client Focused · Tekla Workflow
            </div>
            <h1 className="hero-headline">
              Reliable Offshore Steel Detailing Support for US Fabrication Teams
            </h1>
            <p className="hero-subheadline">
              SEMBADA helps steel fabricators, contractors, and engineering teams transform structural design inputs into accurate shop drawings, erection drawings, and fabrication-ready steel detailing deliverables.
            </p>
            <div className="hero-actions">
              <Button to="/contact" variant="primary" size="lg">
                Request a Quote <ArrowRight size={18} />
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Send Project Documents
              </Button>
            </div>
            <div className="hero-trust-indicators">
              <div className="trust-item">
                <CheckCircle2 size={16} />
                <span>Tekla Structures workflow</span>
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} />
                <span>Shop & erection drawings</span>
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} />
                <span>Clear project coordination</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROBLEM SECTION ===== */}
      <Section id="problem-section" background="light">
        <SectionHeading
          title="Detailing bottlenecks can delay the entire fabrication schedule."
          subtitle="When internal detailing teams are overloaded, projects slow down. Drawings wait. RFIs pile up. Fabrication timelines become harder to protect. SEMBADA helps teams add reliable detailing capacity without the overhead of hiring full-time staff."
        />
        <div className="grid grid-2 grid-problem">
          <div className="pain-card">
            <div className="pain-card-icon"><UserX size={24} /></div>
            <h3>Overloaded internal detailing teams</h3>
            <p>Your in-house detailers are stretched thin across multiple projects, creating bottlenecks that slow down fabrication schedules and increase pressure on deadlines.</p>
          </div>
          <div className="pain-card">
            <div className="pain-card-icon"><Clock size={24} /></div>
            <h3>Slow drawing turnaround</h3>
            <p>When drawings take too long, fabrication shops wait idle, materials sit on hold, and field schedules shift — all adding cost and complexity to the project.</p>
          </div>
          <div className="pain-card">
            <div className="pain-card-icon"><AlertTriangle size={24} /></div>
            <h3>Revision-heavy coordination</h3>
            <p>Design changes, RFI responses, and coordination comments create revision cycles that need quick and accurate updates to keep the project moving forward.</p>
          </div>
          <div className="pain-card">
            <div className="pain-card-icon"><BarChart3 size={24} /></div>
            <h3>Difficulty scaling project capacity</h3>
            <p>Hiring full-time detailers to handle project peaks is expensive and slow. When the workload drops, you carry overhead that affects profitability.</p>
          </div>
        </div>
      </Section>

      {/* ===== SOLUTION SECTION ===== */}
      <Section id="solution-section">
        <div className="solution-grid">
          <div className="solution-content">
            <SectionHeading
              title="An external detailing team that works like an extension of yours."
              subtitle="SEMBADA supports your team with practical steel detailing production, structured communication, and fabrication-focused deliverables. Whether you need support for a single project or recurring detailing capacity, we help keep work moving from model to shop floor."
            />
            <div className="solution-benefits">
              {[
                'Accurate detailing deliverables',
                'Fabrication-ready documentation',
                'Scalable offshore support',
                'Efficient communication',
                'US-client oriented workflow',
                'Support from modeling to drawings',
              ].map((benefit) => (
                <div key={benefit} className="solution-benefit-item">
                  <CheckCircle2 size={18} className="solution-check" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
            <div className="solution-cta">
              <Button to="/services" variant="ghost">
                View Services <ArrowRight size={16} />
              </Button>
            </div>
          </div>
          <div className="solution-visual">
            <img src="/portfolio-1.png" alt="Tekla steel structure model" loading="lazy" />
          </div>
        </div>
      </Section>

      {/* ===== SERVICES PREVIEW ===== */}
      <Section id="services-section" background="light">
        <SectionHeading
          title="From Tekla modeling to fabrication-ready drawings."
          subtitle="Our detailing support is designed around the documents and models fabrication teams actually need to produce, assemble, and erect steel with clarity."
          centered
        />
        <div className="grid grid-4">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
        <div className="section-cta-center">
          <Button to="/services" variant="ghost">
            Explore All Services <ArrowRight size={16} />
          </Button>
        </div>
      </Section>

      {/* ===== WHY SEMBADA ===== */}
      <Section id="why-section" background="navy">
        <SectionHeading
          title="Built for teams that need dependable detailing capacity."
          subtitle="Offshore detailing only works when technical capability, communication, and project discipline come together. SEMBADA focuses on all three."
          centered
          light
        />
        <div className="grid grid-3">
          {whySembada.map((item) => (
            <div key={item.title} className="why-card">
              <div className="why-card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== PROCESS ===== */}
      <Section id="process-section">
        <SectionHeading
          title="A clear process from project files to final deliverables."
          subtitle="Every project starts with understanding the scope, required outputs, timeline, and available information. From there, SEMBADA follows a structured workflow to reduce confusion and support delivery."
        />
        <div className="process-container">
          {processSteps.map((step, index) => (
            <ProcessStep
              key={step.title}
              number={index + 1}
              title={step.title}
              description={step.description}
              isLast={index === processSteps.length - 1}
            />
          ))}
        </div>
        <div className="section-cta-center" style={{ marginTop: 'var(--space-10)' }}>
          <p className="process-cta-text">Have a project ready for detailing?</p>
          <Button to="/contact" variant="primary">
            Send Us Your Files <ArrowRight size={16} />
          </Button>
        </div>
      </Section>

      {/* ===== INDUSTRIES ===== */}
      <Section id="industries-section" background="light">
        <SectionHeading
          title="Detailing support for a wide range of steel structures."
          subtitle="Project types we can support across commercial, industrial, and miscellaneous steel categories."
          centered
        />
        <div className="industry-tags">
          {industryTypes.map((type) => (
            <span key={type} className="industry-tag">{type}</span>
          ))}
        </div>
        <div className="section-cta-center">
          <Button to="/industries" variant="ghost">
            View Industries <ArrowRight size={16} />
          </Button>
        </div>
      </Section>

      {/* ===== PORTFOLIO ===== */}
      <Section id="portfolio-section">
        <SectionHeading
          title="Built around clarity, coordination, and fabrication-ready output."
          subtitle="Representative work categories showing the types of projects and deliverables SEMBADA can support."
          centered
        />
        <div className="grid grid-3">
          {portfolioItems.map((item) => (
            <PortfolioCard key={item.projectType} {...item} />
          ))}
        </div>
      </Section>

      {/* ===== TRUST ===== */}
      <Section id="trust-section" background="charcoal">
        <SectionHeading
          title="Built for serious fabrication teams."
          centered
          light
        />
        <div className="trust-grid">
          {[
            'Experience with US-facing projects',
            'Indonesia-based technical production team',
            'Tekla-focused workflow',
            'Remote collaboration readiness',
            'Clear documentation',
            'Practical understanding of fabrication needs',
          ].map((item) => (
            <div key={item} className="trust-badge">
              <CheckCircle2 size={20} />
              <span>{item}</span>
            </div>
          ))}
        </div>
        <div className="testimonial-placeholder">
          <blockquote>
            "SEMBADA helped us handle detailing capacity during a tight project schedule while keeping communication clear throughout the revision process."
          </blockquote>
          <p className="testimonial-note">— Placeholder testimonial. Will be updated with actual client feedback.</p>
        </div>
      </Section>

      {/* ===== FAQ ===== */}
      <Section id="faq-section-wrapper" background="light">
        <SectionHeading
          title="Frequently asked questions"
          subtitle="Common questions about SEMBADA's steel detailing services, workflow, and deliverables."
          centered
        />
        <FAQAccordion items={faqItems} />
      </Section>
    </>
  );
};

export default Home;
