import React from 'react';
import './ServiceCard.css';

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => {
  return (
    <div className="service-card">
      {icon && <div className="service-card-icon">{icon}</div>}
      <h3 className="service-card-title">{title}</h3>
      <p className="service-card-desc">{description}</p>
    </div>
  );
};
