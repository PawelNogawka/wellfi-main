import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import './Service.scss';
import TextHeading from '../headingComponents/TextHeading';

const Service = ({ title, subtitle, imgSrc, imgAlt, link = '/' }) => {
  return (
    <li className='service'>
      <Link href={link} className='service__link'>
        <Image 
          className='service__img' 
          alt={imgAlt || title || 'Masaż mobilny Beauva'} 
          width={250}  
          height={242} 
          src={imgSrc || '/1.jpg'} 
        />
        <div className="service__bottom">
          <div className="service__subtitle-wrapper">
            <span className="service__subtitle">{subtitle}</span>
            <Image 
              className='service__arrow' 
              alt='' 
              width={11}  
              height={11} 
              src={'/strzalka.svg'} 
            />
          </div>
          <TextHeading>{title}</TextHeading>
        </div>
      </Link>
    </li>
  );
};

export default Service;