import React from 'react'
import Wrapper from '../uiComponents/Wrapper'
import SectionHeading from '../headingComponents/SectionHeading'
import Pricing from './Pricing'

import './PricingSection.scss'

const PricingSection = ({ pricingList }) => {
  return (
    <section className='pricing-section'>
      <Wrapper>
  <SectionHeading
  firstText='Zacznij od '
  secondText='Jednej Wizyty'
  subtitle='Nie musisz od razu brać pakietu. Umów jeden masaż, a jeśli Ci się spodoba, przy pakiecie wychodzi taniej.'
/>
        <div className="pricing-section__container">
          {pricingList.map((item, index) => (
            <Pricing 
              key={item.id}
              title={item.title}
              description={item.description}
              price={item.price}
              period={item.period}
              features={item.features}
              buttonLink={item.buttonLink}
              buttonText={item.buttonText}
              isFeatured={item.isFeatured !== undefined ? item.isFeatured : index === 1}
            />
          ))}
        </div>
      </Wrapper>
    </section>
  )
}

export default PricingSection