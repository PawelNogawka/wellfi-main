import React from 'react'
import ServiceHero from '../heroComponents/ServiceHero'
import ServiceContent from '../servicesComponents/ServiceContent'
import Testimonials from '../servicesComponents/Testimonials'
import FAQ from '../sharedComponents/FAQ'
import Gallery from '../sharedComponents/Gallery'
import ServiceCta from '../ctaComponents/ServiceCta'
import NewsCtaLight from '../newsletterComponents/NewsCtaLight'

const ServicePage = ({ service }) => {
  if (!service) return null;

  // Pobieramy FAQ bezpośrednio z Sanity, a jeśli tablica jest pusta, dajesz fallback
  const faqData = service.faq && service.faq.length > 0 ? service.faq : [];

  return (
    <main>
      <ServiceHero
        title={service.title}
        subtitle={service.subtitle}
        heroImage={service.heroImage}
        duration={service.duration}
        price={service.price}
        bookingButtonText={service.bookingButtonText}
      />

      <ServiceContent
        aboutService={service.aboutService}
        shortDescription={service.shortDescription}
        whatToExpectTitle={service.whatToExpectTitle}
        steps={service.steps}
        preparationTitle={service.preparationTitle}
        preparationSteps={service.preparationSteps}
        benefits={service.benefits}
        schedule={service.schedule}
        duration={service.duration}
        price={service.price}
        bookingButtonText={service.bookingButtonText}
      />

      <Gallery gallery={service.gallery} />

      <Testimonials />

      <FAQ faqData={faqData} />

      <ServiceCta
        title={service.title}
      />

      <NewsCtaLight />
    </main>
  )
}

export default ServicePage