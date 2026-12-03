import React from "react";
import Wrapper from "../uiComponents/Wrapper";
import Image from "next/image";
import "./ContactInfo.scss";

const ContactInfo = () => {
  const whatsappUrl = "https://wa.me/48570650222";

  return (
    <section className="contact-info">
      <Wrapper>
        <div className="contact-info__grid">
          {/* Kontakt */}
          <div className="contact-info__card">
            <div className="contact-info__icon-wrapper">
              <Image
                src="/telefon-1.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                className="contact-info__icon"
              />
            </div>
            <h3 className="contact-info__title">Kontakt</h3>
            <div className="contact-info__content">
              <a href="tel:+48570650222" className="contact-info__link">
                +48 570 650 222
              </a>
              <span className="contact-info__link">
                pawel@wellfi.pl
              </span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-info__link"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Godziny dojazdu */}
          <div className="contact-info__card">
            <div className="contact-info__icon-wrapper">
              <Image
                src="/time.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                className="contact-info__icon"
              />
            </div>
            <h3 className="contact-info__title">Godziny Dojazdu</h3>
            <div className="contact-info__content">
              <p>Poniedziałek – Sobota: 8:00 – 20:00</p>
              <p>Niedziela: po wcześniejszym ustaleniu</p>
            </div>
          </div>

          {/* Obszar działania */}
          <div className="contact-info__card contact-info__card--full">
            <div className="contact-info__icon-wrapper">
              <Image
                src="/dom.svg"
                alt=""
                aria-hidden="true"
                width={24}
                height={24}
                className="contact-info__icon"
              />
            </div>
            <h3 className="contact-info__title">Obszar Działania</h3>
            <div className="contact-info__content">
              <p>Podhale i Pieniny:</p>
              <p>Nowy Targ, Łącko, Krościenko, Szczawnica i okolice.</p>
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};

export default ContactInfo;