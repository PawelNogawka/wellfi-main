import React from 'react';
import SharedBanner from '../heroComponents/SharedBanner';
import ServicesSecondSection from '../servicesComponents/ServicesSecondSection';
import BrwonCta from '../ctaComponents/BrwonCta';
import NewsCtaLight from '../newsletterComponents/NewsCtaLight';

const ServicesPage = ({ services }) => {
  return (
    <main className='services-page'>
      <SharedBanner />
      <ServicesSecondSection services={services} />
      <BrwonCta />
      <NewsCtaLight />
    </main>
  );
};

export default ServicesPage;