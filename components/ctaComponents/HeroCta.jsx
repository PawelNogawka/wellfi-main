import React from 'react'
import Image from 'next/image'
import SectionHeading from '../headingComponents/SectionHeading'
import Button from '../formComponents/Button'

import './HeroCta.scss'

const HeroCta = ({
  firstHeading = "Sprawdź, Czy Dojazd ",
  secondHeading = "Obejmuje Twoją Miejscowość",
  text = "Masaż może się odbyć w mieszkaniu w bloku, w domu, w pensjonacie albo w domku na wynajem. Dojazd obejmuje Nowy Targ, Łącko, Krościenko, Szczawnicę i okolice. Na podstronie sprawdzisz, czy dojazd obejmuje miejsce, w którym jesteś.",
  buttonText = "Sprawdź Dojazd",
  buttonLink = "/dojazd",
  imageSrc = "/stol-do-masazu-mobilnego.jpg",
  imageAlt = "Masaż relaksacyjny z dojazdem do klienta",
  starIcon = "/gwiazdka.svg"
}) => {
  return (
    <div className='hero-cta'>
      <div className="hero-cta__left">
        <Image
          className='hero-cta__image'
          src={imageSrc}
          width={576}
          height={576}
          alt={imageAlt}
        />
      </div>
      <div className="hero-cta__right">
        {starIcon && (
          <Image
            src={starIcon}
            width={40}
            height={40}
            alt=''
            aria-hidden='true'
          />
        )}
        <SectionHeading
          firstText={firstHeading}
          secondText={secondHeading}
        />
        <p className="hero-cta__text">
          {text}
        </p>
        <Button dark to={buttonLink}>
          {buttonText}
        </Button>
      </div>
    </div>
  )
}

export default HeroCta