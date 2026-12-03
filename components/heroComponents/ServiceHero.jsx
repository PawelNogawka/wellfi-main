import React from "react";
import Heading from "../headingComponents/Heading";
import Image from "next/image";
import Link from "next/link";
import Wrapper from "../uiComponents/Wrapper";
import { urlFor } from "@/sanity/lib/image";
import "./ServiceHero.scss";

const ServiceHero = ({ title, subtitle, heroImage, slug }) => {
  // Generowanie URL zdjęcia z Sanity, jeśli istnieje
  const heroImageUrl = heroImage ? urlFor(heroImage).width(1176).height(743).url() : "/aroma.jpg";
  const imageAlt = heroImage?.alt || title || "Zdjęcie usługi";

  return (
    <section className="service-hero">
      <Wrapper>
        <div className="service-hero__container">
          <div className="service-hero__localization">
            <Link href="/">Home </Link>
            <span className="service-hero__separator">/ </span>
            <Link href="/oferta">Oferta </Link>
            <span className="service-hero__separator">/ </span>
            <span className="service-hero__current">{title || "Szczegóły usługi"}</span>
          </div>

          <Heading text={title || "Nazwa usługi"} />
          
          <p className="service-hero__subtitle">
            {subtitle || "Krótki opis usługi"}
          </p>

          <div className="service-hero__image-wrapper">
            <Image
              className="service-hero__image"
              src={heroImageUrl}
              fill
              sizes="(max-width: 1200px) 100vw, 1176px"
              priority
              alt={imageAlt}
            />
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default ServiceHero;