import React, { Suspense } from "react";
import Wrapper from "../uiComponents/Wrapper";
import Heading from "../headingComponents/Heading";
import "./ContactPage.scss";
import Form from "../formComponents/Form";
import ContactInfo from "../contactComponents/ContactInfo";
import QuestionsSection from "../sharedComponents/QuestionsSection";
import NewsCtaLight from "../newsletterComponents/NewsCtaLight";

const ContactPage = () => {
  return (
    <main className="contact-page">
      <Wrapper>
        <section className="contact-page__header">
          <Heading size="small" text="Umów Masaż albo Zadaj Pytanie" />
          <p className="contact-page__text">
            Podaj miejscowość, wybrany masaż i dogodny termin. Napisz też, jeśli masz jakieś pytania.
          </p>
        </section>
        
        {/* Owijamy Form w Suspense dla poprawnego działania useSearchParams */}
        <Suspense fallback={<div>Ładowanie formularza...</div>}>
          <Form />
        </Suspense>

        <ContactInfo />
        <QuestionsSection />
      </Wrapper>
      <NewsCtaLight />
    </main>
  );
};

export default ContactPage;