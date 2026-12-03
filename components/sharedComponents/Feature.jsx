import React from 'react';
import Image from 'next/image';

import './Feature.scss';

const Feature = ({ title, text, icon = '/gwiazdka.svg', isRight }) => {
  return (
    <div className={`feature ${isRight ? 'feature--right-layout' : ''}`}>
      <div className="feature__left">
        <Image src={icon} width={40} height={40} alt={title || 'ikona'} />
      </div>
      <div className="feature__right">
        <h3 className="feature__title">{title}</h3>
        <p className="feature__text">{text}</p>
      </div>
    </div>
  );
};

export default Feature;