import React from "react";
import SectionTitle from "../headingComponents/SectionTitle";
import Wrapper from "../uiComponents/Wrapper";
import Image from "next/image";
import ServiceWidget from "../widgetElements/ServiceWidget";

import "./ServiceContent.scss";

// Dzieli tytuł tak, że ostatnie słowo trafia do drugiej części nagłówka
const splitTitle = (title, fallbackFirst, fallbackSecond) => {
  if (!title) return [fallbackFirst, fallbackSecond];
  const words = title.trim().split(" ");
  if (words.length < 2) return [title + " ", ""];
  return [words.slice(0, -1).join(" ") + " ", words[words.length - 1]];
};

const ServiceContent = ({
  aboutService,
  shortDescription,
  whatToExpectTitle,
  steps,
  preparationTitle,
  preparationSteps,
  benefits,
  schedule,
  duration,
  price,
  bookingButtonText,
}) => {
  const [prepFirst, prepSecond] = splitTitle(
    preparationTitle,
    "Jak się ",
    "przygotować"
  );

  return (
    <section className="service-content">
      <Wrapper>
        <div className="service-content__container">
          {/* Główna treść artykułu */}
          <article className="service-content__article">

            {/* Sekcja 1: O usłudze */}
            <div className="service-content__block">
              <SectionTitle
                firstText="O "
                secondText="zabiegu"
              />
              {shortDescription && (
                <p className="service-content__text service-content__short-desc">
                  {shortDescription}
                </p>
              )}
              <p className="service-content__text">
                {aboutService}
              </p>
            </div>

            {/* Sekcja 2: Przebieg sesji */}
            {steps && steps.length > 0 && (
              <div className="service-content__block">
                <SectionTitle
                  firstText={whatToExpectTitle ? whatToExpectTitle.split(" ")[0] || "Przebieg" : "Przebieg "}
                  secondText={whatToExpectTitle ? whatToExpectTitle.split(" ").slice(1).join(" ") || "sesji" : "sesji"}
                />
                <ul className="service-content__list">
                  {steps.map((step) => (
                    <li className="service-content__item" key={step._key || step.stepNumber}>
                      <h3 className="service-content__item-title">
                        {step.stepNumber}. {step.title}
                      </h3>
                      <p className="service-content__item-text">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sekcja 3: Jak się przygotować */}
            {preparationSteps && preparationSteps.length > 0 && (
              <div className="service-content__block">
                <SectionTitle firstText={prepFirst} secondText={prepSecond} />
                <ul className="service-content__list">
                  {preparationSteps.map((step, index) => (
                    <li
                      className="service-content__item"
                      key={step._key || index}
                    >
                      <h3 className="service-content__item-title">
                         {step.title}
                      </h3>
                      {step.description && (
                        <p className="service-content__item-text">
                          {step.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Sekcja 4: Korzyści */}
            {benefits && benefits.length > 0 && (
              <div className="service-content__block">
                <SectionTitle firstText="Korzyści " secondText="z zabiegu" />
                <ul className="service-content__benefits">
                  {benefits.map((benefit, index) => (
                    <li className="service-content__benefit" key={index}>
                      <Image src="/check.svg" alt="ikona ptaszka" width={24} height={24} />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </article>

          {/* Prawy panel boczny z widgetem */}
          <aside className="service-content__right">
            <ServiceWidget
              schedule={schedule}
              duration={duration}
              price={price}
              bookingButtonText={bookingButtonText}
            />
          </aside>
        </div>
      </Wrapper>
    </section>
  );
};

export default ServiceContent;