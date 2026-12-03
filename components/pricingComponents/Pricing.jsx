import React from 'react'
import Image from 'next/image'
import Button from '../formComponents/Button'

import './Pricing.scss'

const Pricing = ({ 
  title, 
  description, 
  price, 
  period, 
  features = [], 
  buttonLink, 
  buttonText, 
  isFeatured 
}) => {
  const starIcon = isFeatured ? '/primary-light-star.svg' : '/secondary-star.svg'

  return (
    <div className={`pricing ${isFeatured ? 'pricing--featured' : ''}`}>
      <h3 className="pricing__title">{title}</h3>
      <span className="pricing__text">{description}</span>
      <div className="pricing__number">
        <b className="pricing__price">{price} <span>{period}</span></b>
      </div>
      <ul className="pricing__list">
        {features.map((feature, index) => (
          <li key={index} className="pricing__item">
            <Image src={starIcon} width={16} height={16} alt='ikona gwiazdki' />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="pricing__button">
        <Button light={isFeatured} dark={!isFeatured} to={buttonLink || '/'}>
          {buttonText || 'Book Now'}
        </Button>
      </div>
    </div>
  )
}

export default Pricing