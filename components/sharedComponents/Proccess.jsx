"use client";

import React from "react";
import SectionHeading from "../headingComponents/SectionHeading";
import Wrapper from "../uiComponents/Wrapper";

import "./Proccess.scss";

const Proccess = () => {
  const steps = [
    {
      number: "1",
      title: "Umawiamy Termin",
      text: "Wybierasz rodzaj masażu, dzień, godzinę i adres.",
    },
    {
      number: "2",
      title: "Przyjeżdżam na Miejsce",
      text: "Potrzebuję tylko wolnego miejsca w pokoju.",
    },
    {
      number: "3",
      title: "Rozkładam Stół",
      text: "Ustawiam stół, olejki, muzykę i świece.",
    },
    {
      number: "4",
      title: "Masaż i Sprzątanie",
      text: "Po masażu sam składam sprzęt i sprzątam.",
    },
  ];

  return (
    <section className="proccess">
      <Wrapper>
        <SectionHeading
          tag="Jak Wygląda Wizyta"
          firstText="Prosty Przebieg, "
          secondText="Krok po Kroku"
        />
        <div className="proccess__steps">
          {steps.map((step) => (
            <div className="proccess__step" key={step.number}>
              <div className="proccess__left">
                <span className="proccess__number">{step.number}</span>
              </div>
              <div className="proccess__right">
                <h3 className="proccess__title">{step.title}</h3>
                <p className="proccess__text">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </section>
  );
};

export default Proccess;