import React from "react";
import SectionHeading from "../headingComponents/SectionHeading";
import Wrapper from "../uiComponents/Wrapper";
import NewsFormLight from "../formComponents/NewsFormLight";

import './NewsCtaLight.scss';

const NewsCtaLight = () => {
  return (
    <section className="news-cta-light">
      <Wrapper>
        <div className="news-cta-light__container">
          <div className="news-cta-light__left">
            <SectionHeading
              firstText="Promocje, Zniżki "
              secondText="i Nowości"
            />
          </div>
          <div className="news-cta-light__right">
            <p className="news-cta-light__text">
               Zostaw maila, napiszę, gdy będą zniżki albo coś nowego w ofercie.
            </p>
            <NewsFormLight />
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default NewsCtaLight;