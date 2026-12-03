import React from 'react';
import Wrapper from '../uiComponents/Wrapper';
import SectionHeading from '../headingComponents/SectionHeading';
import Service from './Service';

import './ServicesSection.scss';

const ServicesSection = ({ services = [] }) => {
  return (
    <section className='services'>
      <Wrapper>
<SectionHeading
  tag='Oferta'
  withMargin
  firstText='Rodzaje '
  secondText='Masażu'
  subtitle='Kilka rodzajów masażu relaksacyjnego. Wejdź w wybrany, żeby zobaczyć szczegóły.'
/>
        <ul className="services__container">
          {services.map((service) => (
            <Service 
              key={service._id || service.id || service.title}
              title={service.title}
              subtitle={service.subtitle}
              imgSrc={service.imgSrc}
              imgAlt={service.imgAlt}
              link={service.link}
            />
          ))}
        </ul>
      </Wrapper>
    </section>
  );
};

export default ServicesSection;