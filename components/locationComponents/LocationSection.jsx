import React from "react";
import Link from "next/link";
import Image from "next/image";
import Wrapper from "../uiComponents/Wrapper";
import SectionHeading from "../headingComponents/SectionHeading";
import "./LocationsSection.scss";

const LOCATIONS_DATA = [
  {
    title: "Nowy Targ",
    subtitle: "i okoliczne miejscowości",
    description:
      "Domy · apartamenty · hotele · pensjonaty · domki na wynajem · plener",
    image: "/nowy-targ.jpg",
  },
  {
    title: "Łącko",
    subtitle: "i okoliczne miejscowości",
    description:
      "Domy · apartamenty · hotele · pensjonaty · domki na wynajem · plener",
    image: "/lacko.jpg",
  },
  {
    title: "Krościenko",
    subtitle: "i okoliczne miejscowości",
    description:
      "Domy · apartamenty · hotele · pensjonaty · domki na wynajem · plener",
    image: "/kroscienko.jpg",
  },
  {
    title: "Szczawnica",
    subtitle: "i okoliczne miejscowości",
    description:
      "Domy · apartamenty · hotele · pensjonaty · domki na wynajem · plener",
    image: "/szczawnica.jpg",
  },
];

const LocationsSection = ({
  tag = "Obszar dojazdu",
  firstHeading = "Gdzie",
  secondHeading = " Dojeżdżam?",
  subtitleText = "Do Twojego domu, mieszkania lub hotelu — przyjeżdżam w poniższe miejsca oraz we wszystkie miejscowości wokół nich.",
}) => {
  return (
    <section className="locations-section">
      <Wrapper>
        <div className="locations-section__container">
          {/* Nagłówek sekcji z SectionHeading */}
          <div className="locations-section__header">
            <SectionHeading
              tag={tag}
              firstText={firstHeading}
              secondText={secondHeading}
              subtitle={subtitleText}
            />
          </div>

          {/* Siatka kart informacyjnych */}
          <div className="locations-section__grid">
            {LOCATIONS_DATA.map((item, index) => (
              <div key={index} className="location-card">
                <div className="location-card__image-wrapper">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="location-card__image"
                  />
                </div>
                <div className="location-card__content">
                  <div className="location-card__top">
                    <h3 className="location-card__title">{item.title}</h3>
                    <p className="location-card__subtitle">{item.subtitle}</p>
                  </div>
                  <div className="location-card__divider"></div>
                  <div className="location-card__footer">
                    <span className="location-card__link">
                      {item.description}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dolny baner informacyjny */}
          <div className="locations-aside">
            <div className="locations-aside__left">
              <div className="locations-aside__line"></div>
              <h3 className="locations-aside__title">Jesteś gdzieś obok?</h3>
            </div>
            <p className="locations-aside__text">
              Napisz, gdzie planujesz wizytę — lista nie kończy się na tych
              miejscowościach. Możliwość dojazdu, termin i koszt potwierdzę
              indywidualnie, zanim się umówimy.
            </p>
          </div>

          {/* Trzy kafelki na samym dole z unikalnymi ikonami nad tytułem */}
          <div className="locations-features">
            <Link href="/kontakt" className="feature-box feature-box--link">
              <div className="feature-box__icon-wrapper">
                <Image
                  src="/secondary-localization.svg"
                  alt="Ikona lokalizacji"
                  width={42}
                  height={42}
                  className="feature-box__icon"
                />
              </div>
              <h3 className="feature-box__title">Inna miejscowość?</h3>
              <p className="feature-box__desc">
                Podaj dokładne miejsce wizyty — sprawdzę możliwość dojazdu i
                potwierdzę szczegóły.
              </p>
            </Link>

            <div className="feature-box">
              <div className="feature-box__icon-wrapper">
                <Image
                  src="/secondary-parking.svg"
                  alt="Ikona parkingu"
                  width={42}
                  height={42}
                  className="feature-box__icon"
                />
              </div>
              <h3 className="feature-box__title">Parking</h3>
              <p className="feature-box__desc">
                Prośba o wskazanie miejsca, gdzie mogę bezpiecznie zaparkować.
              </p>
            </div>

            <div className="feature-box">
              <div className="feature-box__icon-wrapper">
                <Image
                  src="/secondary-alarm.svg"
                  alt="Ikona czasu"
                  width={42}
                  height={42}
                  className="feature-box__icon"
                />
              </div>
              <h3 className="feature-box__title">Godziny dojazdu</h3>
              <p className="feature-box__desc">
                Pon–Sob, 8:00–20:00. Niedziele po wcześniejszym ustaleniu.
              </p>
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default LocationsSection;