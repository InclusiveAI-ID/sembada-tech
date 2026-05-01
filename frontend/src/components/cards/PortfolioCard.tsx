import React from 'react';
import './PortfolioCard.css';

interface PortfolioCardProps {
  imageSrc: string;
  projectType: string;
  scope: string;
  deliverables: string;
  label?: string;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  imageSrc,
  projectType,
  scope,
  deliverables,
  label = 'Sample Project Format',
}) => {
  return (
    <div className="portfolio-card">
      <div className="portfolio-card-image">
        <img src={imageSrc} alt={projectType} loading="lazy" />
        <span className="portfolio-card-label">{label}</span>
      </div>
      <div className="portfolio-card-body">
        <h3 className="portfolio-card-title">{projectType}</h3>
        <div className="portfolio-card-meta">
          <div className="portfolio-meta-item">
            <span className="portfolio-meta-label">Scope</span>
            <span className="portfolio-meta-value">{scope}</span>
          </div>
          <div className="portfolio-meta-item">
            <span className="portfolio-meta-label">Deliverables</span>
            <span className="portfolio-meta-value">{deliverables}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
