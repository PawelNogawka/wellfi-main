import React from 'react'
import './SectionTitle.scss'

const SectionTitle = ({ firstText, secondText }) => {
  return (
    <h2 className='section-title'>
      <span className="section-title__first">{firstText} </span>
      <span className="section-title__second">{secondText}</span>
    </h2>
  )
}

export default SectionTitle