import React from 'react'
import Button from '../../formComponents/Button'

import './LineButtons.scss'

const LineButtons = ({ 
  primaryText = "Book Your Experience", 
  primaryLink = "/", 
  secondaryText = "Explore Services", 
  secondaryLink = "/" 
}) => {
  return (
    <div className='line-bts'>
      <Button light to={primaryLink}>{primaryText}</Button>
      <Button to={secondaryLink} transparent>{secondaryText}</Button>
    </div>
  )
}

export default LineButtons