import React from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "../formComponents/Button";

import './ServicesCard.scss';

const ServicesCard = ({ category, title, description, image, link }) => {
  return (
    <li className="services-card">
      <Link href={link || "/"} className="services-card__link">
        <Image
          className="services-card__img"
          alt={title || ""}
          width={460}
          height={515}
          src={image || "/1.jpg"}
        />
        
        {/* Domyślny dół karty (30% wysokości) */}
        <div className="services-card__bottom">
          <span className="services-card__category">{category}</span>
          <h3 className="services-card__title">{title}</h3>
        </div>

        {/* Zawartość pokazywana po najechaniu na całą kartę */}
        <div className="services-card__background">
          <span className="services-card__category services-card__category--background">{category}</span>
          <h3 className="services-card__title services-card__title--background">{title}</h3>
          <p className="services-card__text">{description}</p>
          <Button light>Przeczytaj Więcej</Button>
        </div>
      </Link>
    </li>
  );
};

export default ServicesCard;