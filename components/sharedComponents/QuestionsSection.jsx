'use client'
import React, { useState } from "react";
import Wrapper from "../uiComponents/Wrapper";
import SectionHeading from "../headingComponents/SectionHeading";
import Image from "next/image";
import "./QuestionsSection.scss";

const defaultFaqData = [
  {
    question: "Jak umówić masaż?",
    answer: "Wystarczy zadzwonić pod numer +48 570 650 222 albo wysłać wiadomość przez formularz. Podaj miejscowość, rodzaj masażu i dogodny termin.",
  },
  {
    question: "Do jakich miejscowości jest dojazd?",
    answer:"Dojeżdżam do Nowego Targu, Łącka, Krościenka, Szczawnicy oraz do wielu mniejszych miejscowości pomiędzy nimi. Jeśli Twoja miejscowość leży w tym regionie, napisz lub zadzwoń – ustalimy szczegóły.",
  },
  {
    question: "Gdzie może odbyć się masaż?",
    answer: "W mieszkaniu w bloku, w domu, w pensjonacie albo w domku na wynajem. Potrzebne jest tylko wolne miejsce w pokoju na rozłożenie stołu.",
  },
  {
    question: "Co trzeba przygotować przed masażem?",
    answer: "Nic nie musisz przygotowywać – wszystko przywozę ze sobą. Stół do masażu, ręczniki, olejki i muzykę. Wystarczy odrobina wolnego miejsca w pokoju.",
  },
  {
    question: "Ile trwa masaż i ile kosztuje?",
    answer: "Masaż trwa od godziny do 90 minut, zależnie od rodzaju. Ceny zaczynają się od 150 zł, a przy pakiecie 5 lub 10 masaży cena za jeden jest niższa.",
  },
  {
    question: "W jakich godzinach jest dojazd?",
    answer: "Od poniedziałku do soboty w godzinach 8:00-20:00. Niedziele po wcześniejszym ustaleniu.",
  },
  {
    question: "Czy są przeciwwskazania do masażu?",
    answer: "Tak, dlatego przed masażem wypełnia się krótką listę przeciwwskazań. Jeśli masz wątpliwości, wspomnij o nich przy umawianiu terminu.",
  },
  {
    question: "Gdzie zaparkować?",
    answer: "Wystarczy wskazać miejsce, gdzie można bezpiecznie zostawić samochód.",
  },
];

const QuestionsSection = ({
  firstText = "Najczęstsze ",
  secondText = "Pytania",
  text = "Krótkie odpowiedzi przed rezerwacją.",
  items = defaultFaqData
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id='faq' className="questions-section">
      <Wrapper>
        <div className="questions-section__container">
          {/* Lewa strona: Nagłówek i opis */}
          <div className="questions-section__left">
            <SectionHeading firstText={firstText} secondText={secondText} />
            {text && <p className="questions-section__text">{text}</p>}
          </div>

          {/* Prawa strona: Lista pytań */}
          <div className="questions-section__right">
            {items.map((item, index) => {
              const isOpen = activeIndex === index;
              return (
                <div
                  key={index}
                  className={`questions-section__item ${isOpen ? "questions-section__item--active" : ""}`}
                  onClick={() => toggleAccordion(index)}
                >
                  <div className="questions-section__question-row">
                    <h3 className="questions-section__question">{item.question}</h3>
                    <div className={`questions-section__arrow ${isOpen ? "questions-section__arrow--open" : ""}`}>
                      <Image
                        src="/strzalka-dol.svg"
                        alt=""
                        aria-hidden="true"
                        width={24}
                        height={24}
                        className="questions-section__arrow-icon"
                      />
                    </div>
                  </div>
                  {isOpen && <p className="questions-section__answer">{item.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default QuestionsSection;