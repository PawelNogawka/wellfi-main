import React from "react";
import Wrapper from "../uiComponents/Wrapper";
import SectionHeading from "../headingComponents/SectionHeading";
import Button from "../formComponents/Button";

import './BookCta.scss'

const BookCta = () => {
  return (
    <Wrapper>
      <section className="book-cta">
        <SectionHeading firstText="Umów Masaż " secondText="Już Dziś" />
        <p className="book-cta__text">
          Zadzwoń albo napisz, a ustalimy dzień, godzinę i adres.
        </p>
        <Button dark to="/kontakt">Umów Masaż</Button>
      </section>
    </Wrapper>
  );
};

export default BookCta;