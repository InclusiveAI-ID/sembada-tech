import React from 'react';
import './BenefitCard.css';

interface BenefitCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const BenefitCard: React.FC<BenefitCardProps> = ({ title, description, icon }) => {
  return (
    <div className="benefit-card">
      {icon && <div className="benefit-card-icon">{icon}</div>}
      <div className="benefit-card-content">
        <h4 className="benefit-card-title">{title}</h4>
        <p className="benefit-card-desc">{description}</p>
      </div>
    </div>
  );
};
