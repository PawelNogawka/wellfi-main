import React from 'react'
import Wrapper from '../uiComponents/Wrapper'
import SectionHeading from '../headingComponents/SectionHeading'
import LineButtons from '../heroComponents/heroButtons/LineButtons'

import './BrownCta.scss'

const BrownCta = () => {
  return (
    <Wrapper>
      <section className='brown-cta'>
        <SectionHeading
          isWhite
          firstText="Umów termin "
          secondText="Masażu"
        />
        <p className="brown-cta__text">
          Wybierz masaż i umów termin. Jeśli nie wiesz, który będzie dla Ciebie dobry, zadzwoń, a pomogę Ci wybrać.
        </p>
     <LineButtons
  primaryText="Umów Masaż"
  primaryLink="/kontakt"
  secondaryText="Zadzwoń"
  secondaryLink="tel:+48570650222"
/>
      </section>
    </Wrapper>
  )
}

export default BrownCta