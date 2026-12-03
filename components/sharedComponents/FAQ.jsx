"use client";

import React, { useState } from "react";
import Wrapper from "../uiComponents/Wrapper";
import SectionHeading from "../headingComponents/SectionHeading";
import Image from "next/image";
import "./FAQ.scss";

const FAQ = ({
  faqData = [],
  firstHeading = "Pytania i",
  secondHeading = " Odpowiedzi",
  subtitleText = "Najczęściej zadawane pytania o masaż i umawianie wizyty.",
}) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq">
      <Wrapper>
        <div className="faq__container">
          <div className="faq__title-wrapper">
            <SectionHeading
              firstText={firstHeading}
              secondText={secondHeading}
              subtitle={subtitleText}
            />
          </div>

          <div className="faq__list">
            {faqData.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className={`faq__item ${isOpen ? "faq__item--open" : ""}`}
                  onClick={() => toggleFAQ(index)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleFAQ(index);
                    }
                  }}
                >
                  <div className="faq__question-header">
                    <span className="faq__question-text">{item.question}</span>
                    <span className="faq__icon">
                      <Image
                        src={isOpen ? "/minus.svg" : "/plus.svg"}
                        alt={isOpen ? "Zamknij" : "Otwórz"}
                        width={24}
                        height={24}
                      />
                    </span>
                  </div>

                  <div className="faq__answer-wrapper">
                    <div className="faq__answer-content">
                      <p className="faq__answer-text">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default FAQ;