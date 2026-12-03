import React from "react";
import Wrapper from "../uiComponents/Wrapper";
import SectionHeading from "../headingComponents/SectionHeading";
import ServicesCard from "./ServicesCard";
import "./ServicesSecondSection.scss";

const ServicesSecondSection = ({ services }) => {
  return (
    <section className="services-second">
      <Wrapper>
        <div className="services-second__container">
          <div className="services-second__header">
            <SectionHeading
              firstText="Rodzaje "
              secondText="Masażu"
            />
          <p className="services-second__text">
  Różnią się techniką, czasem trwania i tym, jak się po nich czujesz. Kliknij w wybrany, żeby dowiedzieć się więcej.
</p>
          </div>
          <div className="services-second__box">
            <ul className="services-second__list">
              {services?.map((service) => (
                <ServicesCard
                  key={service._id}
                  category={service.category}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                  link={`/oferta/${service.slug}`}
                />
              ))}
            </ul>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default ServicesSecondSection;