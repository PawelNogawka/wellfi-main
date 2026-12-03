import React from 'react';
import Wrapper from '../uiComponents/Wrapper';
import Image from 'next/image';
import SectionHeading from '../headingComponents/SectionHeading';

import './OneTestimonial.scss';

const OneTestimonial = () => {
  return (
    <section className="one-testimonial">
      <Wrapper>
        <div className="one-testimonial__container">
          
          {/* Nagłówek sekcji */}
          <header className="one-testimonial__header">
            <Image 
              src="/gwiazdka-biala.svg" 
              width={40} 
              height={40} 
              alt="ikona gwiazdki" 
            />
            <SectionHeading isWhite firstText="Voices of " secondText="Wellness" />
          </header>
          
          {/* Semantyczny blok cytatu / opinii */}
          <figure className="one-testimonial__testimonial">
            <blockquote className="one-testimonial__quote">
              <p>
                “Beauva is my personal escape. Every visit leaves me refreshed, glowing, and completely relaxed. The team is amazing! I’ve been a loyal client for over two years and it just keeps getting better.”
              </p>
            </blockquote>
            <figcaption className="one-testimonial__customer">
              Lana Morris, Long-time Client
            </figcaption>
          </figure>

        </div>
      </Wrapper>
    </section>
  );
};

export default OneTestimonial;