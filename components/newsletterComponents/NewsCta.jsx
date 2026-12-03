import React from "react";
import SectionHeading from "../headingComponents/SectionHeading";
import Wrapper from "../uiComponents/Wrapper";
import NewsForm from "../formComponents/NewsForm";

import './NewsCta.scss'

const NewsCta = () => {
  return (
    <section className="news-cta">
      <Wrapper>
        <div className="news-cta__container">
          <div className="news-cta__left">
            {" "}
            <SectionHeading
            isWhite
    firstText="Promocje, Zniżki "
              secondText="i Nowości"
            />
          </div>
          <div className="news-cta__right">
            <p className="news-cta__text">
           Nowe masaże, zniżki i wolne terminy. Wszystko prosto na e-mail.
            </p>
            <NewsForm />
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default NewsCta;
