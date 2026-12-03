import React from 'react';
import SectionHeading from '../headingComponents/SectionHeading';
import Wrapper from '../uiComponents/Wrapper';

import './CounterSection.scss';

const CounterSection = ({
  firstText = 'Our Journey ',
  secondText = 'in Numbers',
  boldText = 'Every number tells a story —',
  descriptionText = ' of glowing skin, happy hearts, and meaningful spa moments.',
  counters = [
    { id: 1, number: '5,2K+', label: 'Happy Clients Served' },
    { id: 2, number: '98%', label: 'Satisfaction Rate' },
    { id: 3, number: '15+', label: 'Years of Experience' },
    { id: 4, number: '30+', label: 'Expert Specialists' },
  ],
}) => {
  // Automatyczne dzielenie tablicy liczników na lewą i prawą kolumnę
  const midpoint = Math.ceil(counters.length / 2);
  const leftCounters = counters.slice(0, midpoint);
  const rightCounters = counters.slice(midpoint);

  return (
    <section className="counter-section">
      <Wrapper>
        <div className="counter-section__container">
          <div className="counter-section__text">
            <SectionHeading firstText={firstText} secondText={secondText} />
            {/* Zmiana <p> na zwykły kontener tekstowy bez flexa */}
            <p className="counter-section__text">
              <b className="counter-section__bold">{boldText}</b>
              {descriptionText}
            </p>
          </div>
          
          <div className="counter-section__counter">
            <div className="counter-section__counter-left">
              {leftCounters.map((item) => (
                <div className="counter-section__tile" key={item.id || item.number}>
                  <b className="counter-section__number">{item.number}</b>
                  <span className="counter-section__span">{item.label}</span>
                </div>
              ))}
            </div>
            
            <div className="counter-section__counter-right">
              {rightCounters.map((item) => (
                <div className="counter-section__tile" key={item.id || item.number}>
                  <b className="counter-section__number">{item.number}</b>
                  <span className="counter-section__span">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default CounterSection;