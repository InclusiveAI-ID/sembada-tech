import React from 'react';
import './ProcessStep.css';

interface ProcessStepProps {
  number: number;
  title: string;
  description: string;
  isLast?: boolean;
}

export const ProcessStep: React.FC<ProcessStepProps> = ({ number, title, description, isLast = false }) => {
  return (
    <div className={`process-step ${isLast ? 'process-step-last' : ''}`}>
      <div className="process-step-indicator">
        <div className="process-step-number">{number}</div>
        {!isLast && <div className="process-step-line" />}
      </div>
      <div className="process-step-content">
        <h3 className="process-step-title">{title}</h3>
        <p className="process-step-desc">{description}</p>
      </div>
    </div>
  );
};
