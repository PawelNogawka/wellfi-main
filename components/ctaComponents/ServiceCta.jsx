import React from 'react'
import Wrapper from '../uiComponents/Wrapper'
import SectionHeading from '../headingComponents/SectionHeading'
import LineButtons from '../heroComponents/heroButtons/LineButtons'
import Image from 'next/image'
import './ServiceCta.scss'

const ServiceCta = ({ title, bookingButtonText }) => {
  return (
    <Wrapper>
      <section className="service-cta">
        <div className="service-cta__container">
          <div className="service-cta__content">
            <SectionHeading 
              isWhite 
              firstText="Umów " 
              secondText="Masaż u Siebie"
            />
            <p className="service-cta__text">
              Napisz lub zadzwoń, a ustalimy termin i miejsce. Dojazd jest wliczony w cenę.
            </p>
            <LineButtons 
              primaryText={bookingButtonText || "Umów masaż"}
              primaryLink="/kontakt"
              secondaryText="Zobacz inne masaże"
              secondaryLink="/oferta"
            />
          </div>

          <div className="service-cta__image-wrapper">
            <Image
              src="/masaz-relaksacyjny-plecow.jpg"
              alt="Masaż relaksacyjny pleców z dojazdem"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="service-cta__image"
            />
          </div>
        </div>
      </section>
    </Wrapper>
  )
}

export default ServiceCta