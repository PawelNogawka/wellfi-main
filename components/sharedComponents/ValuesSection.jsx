import React from 'react';
import Image from 'next/image';
import Wrapper from '../uiComponents/Wrapper';
import SectionHeading from '../headingComponents/SectionHeading';
import './ValuesSection.scss';

const DEFAULT_ITEMS = [
  {
    id: 1,
    title: "Domy i domki na wynajem",
    text: "Przyjeżdżam do domu lub domku, w którym mieszkasz. Przywożę cały sprzęt, nie musisz nic przygotowywać.",
    icon: "/Vector.svg"
  },
  {
    id: 2,
    title: "Pensjonaty i hotele",
    text: "Masaż w Twoim pokoju. Wcześniej sprawdzimy, czy obiekt pozwala na wizyty zewnętrznych osób.",
    icon: "/Vector.svg"
  },
  {
    id: 3,
    title: "Apartamenty",
    text: "Masaż w apartamencie, w którym się zatrzymałaś. Wystarczy trochę wolnego miejsca na łóżko do masażu.",
    icon: "/Vector.svg"
  },
  {
    id: 4,
    title: "Mieszkania w bloku",
    text: "Dojeżdżam też do zwykłych mieszkań. Wystarczy kawałek wolnej przestrzeni, resztę zabieram ze sobą.",
    icon: "/Vector.svg"
  },
  {
    id: 5,
    title: "Plener",
    text: "Masaż na zewnątrz, na przykład w ogrodzie, na tarasie albo na działce. Zależy od pogody i miejsca, ustalimy to wcześniej.",
    icon: "/Vector.svg"
  },
  {
    id: 6,
    title: "Imprezy okolicznościowe",
    text: "Urodziny, spotkania ze znajomymi, firmowe wyjazdy. Napisz, ile osób będzie, i razem ustalimy zabiegi oraz godziny.",
    icon: "/Vector.svg"
  },
  {
    id: 7,
    title: "Wyjazdy w góry",
    text: "Nowy Targ, Łącko, Krościenko, Szczawnica i okolice. Podaj, gdzie nocujesz, a potwierdzę dojazd i termin.",
    icon: "/Vector.svg"
  }
];

const ValuesSection = ({
  firstHeading = "Przyjadę tam, gdzie jesteś.",
  secondHeading = " Dla jednej osoby i dla grupy",
  subtitleText = "Masaż mobilny w domkach, apartamentach, hotelach i mieszkaniach. Przyjeżdżam z całym sprzętem.",
  items = DEFAULT_ITEMS,
  defaultIcon = "/primary-subtle-kwiatek.svg"
}) => {
  return (
    <section className="values-section">
      <Wrapper>
        <div className="values-section__container">

          {/* Lewa kolumna: Nagłówek */}
          <div className="values-section__left">
            <SectionHeading
              firstText={firstHeading}
              secondText={secondHeading}
              subtitle={subtitleText}
              isWhite={true}
            />
          </div>

          {/* Prawa kolumna: Lista z ikonami */}
          <div className="values-section__right">
            {items.map((item, index) => {
              const iconPath = item.icon || defaultIcon;

              return (
                <div className="value-item" key={item.id || index}>
                  {iconPath && (
                    <div className="value-item__icon-wrapper">
                      <Image
                        src={iconPath}
                        alt={item.title || "Ikona"}
                        width={42}
                        height={42}
                        className="value-item__icon"
                      />
                    </div>
                  )}
                  <div className="value-item__content">
                    <h3 className="value-item__title">{item.title}</h3>
                    <p className="value-item__text">{item.text}</p>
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

export default ValuesSection;