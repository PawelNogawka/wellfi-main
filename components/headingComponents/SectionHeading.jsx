import React from 'react';
import './SectionHeading.scss';

const SectionHeading = ({ 
  firstText = "", 
  secondText = "", 
  subtitle = "", 
  tag = "", 
  isWhite = false,
  withMargin = false // <-- Nowa flaga decydująca o marginesie
}) => {
  const themeClass = isWhite ? 'section-heading--white' : 'section-heading--dark';
  const marginClass = withMargin ? 'section-heading--with-margin' : '';

  return (
    <div className={`section-heading ${themeClass} ${marginClass}`}>
      {tag && <span className="section-heading__tag">{tag}</span>}
      
      <h2>
        <span className="section-heading__first">{firstText}</span>
        <span className="section-heading__second">{secondText}</span>
      </h2>
      
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionHeading;