import React from 'react';
import './Section.css';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'light' | 'navy' | 'charcoal';
}

export const Section: React.FC<SectionProps> = ({
  children,
  id,
  className = '',
  background = 'white',
}) => {
  return (
    <section
      id={id}
      className={`section section-bg-${background} ${className}`.trim()}
    >
      <div className="container">{children}</div>
    </section>
  );
};
