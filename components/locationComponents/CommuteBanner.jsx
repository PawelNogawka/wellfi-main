import React from 'react';
import Wrapper from '../uiComponents/Wrapper';
import Heading from '../headingComponents/Heading';
import CommuteForm from '../formComponents/CommuteForm';

import './CommuteBanner.scss';

const CommuteBanner = ({
  title = "Gdzie dojeżdżam?",
  text = "Nowy Targ, Łącko, Krościenko, Szczawnica i wszystkie miejscowości wokół nich. Wpisz swoją miejscowość i sprawdź, czy dojeżdżam na miejsce.",
  onCheckCity
}) => {
  return (
    <section className="commute-banner">
      <Wrapper>
        <div className="commute-banner__container">
          <div className="commute-banner__header">
            <Heading text={title} isWhite />
            <p className="commute-banner__subtitle">{text}</p>
          </div>
          <div className="commute-banner__form-wrapper">
            <CommuteForm onCheck={onCheckCity} />
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default CommuteBanner;