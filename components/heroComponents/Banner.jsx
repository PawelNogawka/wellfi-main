import React from 'react'
import Heading from '../headingComponents/Heading'
import LineButtons from './heroButtons/LineButtons'
import Wrapper from '../uiComponents/Wrapper'

import './Banner.scss'

const Banner = ({
title = "Masaż z Dojazdem na Podhalu i w Pieninach",
  text = "Kilka rodzajów masażu relaksacyjnego do wyboru. Wszystkie odbywają się u Ciebie, bez wychodzenia z domu.",
  primaryText = "Zobacz Rodzaje Masaży",
  primaryLink = "/oferta",
  secondaryText = "Umów Masaż",
  secondaryLink = "/kontakt"
}) => {
  return (
    <section className='banner'>
      <Wrapper>
        <div className="banner__container">
          <div className="banner__hero">
            <Heading text={title} isWhite />
            <p className="banner__text">{text}</p>
            <LineButtons
              primaryText={primaryText}
              primaryLink={primaryLink}
              secondaryText={secondaryText}
              secondaryLink={secondaryLink}
            />
          </div>
        </div>
      </Wrapper>
    </section>
  )
}

export default Banner