import React from 'react';
import SectionHeading from '../headingComponents/SectionHeading';
import Wrapper from '../uiComponents/Wrapper';
import Feature from './Feature';
import Image from 'next/image';
import './Features.scss';

const Features = ({ leftFeatures = [], rightFeatures = [], imageSrc = '/2.jpg', imageAlt = '' }) => {
  return (
    <section className='features'>
      <Wrapper>
<SectionHeading
  withMargin
  firstText="Przywożę ze sobą "
  secondText="wszystko, co potrzebne"
  subtitle="Składany stół, olejki, głośnik, świece i ręczniki."
/>
        <div className="features__container">
          {/* Lewa kolumna */}
          <div className="features__box features__box--left">
            {leftFeatures.map((feature) => (
              <Feature 
                key={feature.id}
                title={feature.title}
                text={feature.text}
                icon={feature.icon}
              />
            ))}
          </div>
          
          {/* Prawa strona na telefonie (zdjęcie + kafelki pod spodem) */}
          <div className="features__mobile-group">
            <div className="features__box features__box--image">
              <Image 
                className='features__image' 
                src={imageSrc} 
                width={576} 
                height={576} 
                alt={imageAlt} 
              />
            </div>
               
            <div className="features__box features__box--right">
              {rightFeatures.map((feature) => (
                <Feature 
                  key={feature.id}
                  title={feature.title}
                  text={feature.text}
                  icon={feature.icon}
                  isRight={true}
                />
              ))}
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default Features;