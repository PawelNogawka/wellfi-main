"use client";

import React, { useRef } from "react";
import Wrapper from "../uiComponents/Wrapper";
import SectionHeading from "../headingComponents/SectionHeading";
import Image from "next/image";
import "./Testimonials.scss";

const Testimonials = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  const testimonialsData = [
    {
      text: "Niesamowite doświadczenie! Olejki i technika masażu całkowicie uwolniły napięcie, z którym walczyłem od tygodni. Zdecydowanie polecam każdemu.",
      author: "Anna Kowalska",
    },
    {
      text: "Pełen profesjonalizm i niesamowita atmosfera. Wyszłam z gabinetu zrelaksowana jak nigdy dotąd. Na pewno wrócę po kolejny zabieg.",
      author: "Katarzyna Nowak",
    },
    {
      text: "Cudowny relaks dla ciała i umysłu. Terapeuta świetnie dobrał olejki do moich aktualnych potrzeb. Czuję się w pełni zregenerowany.",
      author: "Michał Wiśniewski",
    },
  ];

  return (
    <section className="testimonials">
      <Wrapper>
        <div className="testimonials__container">
          
          <div className="testimonials__header">
            {/* Nagłówek teraz po lewej stronie */}
            <div className="testimonials__title-wrapper">
              <SectionHeading
                firstText="Co mówią "
                secondText="nasi klienci"
                isWhite
              />
            </div>

            {/* Strzałki teraz po prawej stronie */}
            <div className="testimonials__arrows">
              <button 
                className="testimonials__arrow testimonials__arrow--left" 
                onClick={scrollLeft}
                aria-label="Poprzednia opinia"
              >
                <Image src="/strzalka-lewa.svg" alt="" width={24} height={24} />
              </button>
              <button 
                className="testimonials__arrow testimonials__arrow--right" 
                onClick={scrollRight}
                aria-label="Następna opinia"
              >
                <Image src="/strzalka-prawa.svg" alt="" width={24} height={24} />
              </button>
            </div>
          </div>

          <div className="testimonials__slider" ref={sliderRef}>
            {testimonialsData.map((item, index) => (
              <div className="testimonials__card" key={index}>
                <p className="testimonials__text">„{item.text}”</p>
                <span className="testimonials__author">{item.author}</span>
              </div>
            ))}
          </div>

        </div>
      </Wrapper>
    </section>
  );
};

export default Testimonials;