import React from "react";
import Wrapper from "../uiComponents/Wrapper";
import Image from "next/image";
import Link from "next/link";

import './Footer.scss';

const Footer = ({ dark = false }) => {
  // Wybór przyrostka dla ikonek w zależności od wariantu
  const iconSuffix = dark ? "-subtle" : "";

  return (
    <footer className={`footer ${dark ? "footer--dark" : ""}`}>
      <Wrapper>
        <div className="footer__container">
          <div className="footer__box">

            {/* Lewa kolumna: Logo i Godziny pracy */}
            <div className="footer__left">
              <Link href="/" className="footer__logo">
                <Image
                  className="footer__logo-img"
                  src={`/primary-subtle-logo.svg`}
                  width={56}
                  height={56}
                  alt="Wellfi Logo"
                />
                <span className="footer__logo-span">Wellfi</span>
              </Link>

              <div className="footer__working">
                <h3 className="footer__working-title">Godziny pracy</h3>
                <div className="footer__working-days">
                  <b className="footer__working-bold">Poniedziałek - Piątek:</b>
                  <span className="footer__working-hours">10:00 - 21:00</span>
                </div>
                <div className="footer__working-days">
                  <b className="footer__working-bold">Sobota:</b>
                  <span className="footer__working-hours">10:00 - 20:00</span>
                </div>
                <div className="footer__working-days">
                  <b className="footer__working-bold">Niedziela:</b>
                  <span className="footer__working-hours">Do uzgodnienia</span>
                </div>
              </div>
            </div>

            {/* Prawa kolumna: Menu i Kontakt z lokalizacjami */}
            <div className="footer__right">

              {/* Menu główne */}
              <nav className="footer__nav">
                <h3 className="footer__nav-title">Menu</h3>
                <ul className="footer__nav-list">
                  <li className="footer__nav-item">
                    <Link href="/">Strona główna</Link>
                  </li>
                  <li className="footer__nav-item">
                    <Link href="/oferta">Oferta</Link>
                  </li>
                  <li className="footer__nav-item">
                    <Link href="/dojazd">Dojazd</Link>
                  </li>
                  <li className="footer__nav-item">
                    <Link href="#faq">FAQ</Link>
                  </li>
                  <li className="footer__nav-item">
                    <Link href="/kontakt">Kontakt</Link>
                  </li>
                </ul>
              </nav>

              {/* Kontakt i Obszar dojazdu */}
              <nav className="footer__nav">
                <h3 className="footer__nav-title">Kontakt i dojazd</h3>
                <ul className="footer__nav-list footer__contact-list">

                  {/* Telefon */}
                  <li className="footer__nav-item">
                    <Link href="tel:+48570650222" className="footer__contact-link">
                      <Image
                        src={`/telefon${iconSuffix}.svg`}
                        width={20}
                        height={20}
                        alt="ikona telefonu"
                      />
                      <span>+48 570 650 222</span>
                    </Link>
                  </li>

                  {/* E-mail */}
                  <li className="footer__nav-item">
                    <div className="footer__contact-link">
                      <Image
                        src={`/mail${iconSuffix}.svg`}
                        width={20}
                        height={20}
                        alt="ikona e-maila"
                      />
                      <span>pawel@wellfi.pl</span>
                    </div>
                  </li>

                  {/* Szczawnica i Krościenko */}
                  <li className="footer__nav-item">
                    <div className="footer__contact-link">
                      <Image
                        src={`/lokalizacja${iconSuffix}.svg`}
                        width={20}
                        height={20}
                        alt="ikona lokalizacji"
                      />
                      <span>Szczawnica i Krościenko n. Dunajcem</span>
                    </div>
                  </li>

                  {/* Nowy Targ */}
                  <li className="footer__nav-item">
                    <div className="footer__contact-link">
                      <Image
                        src={`/lokalizacja${iconSuffix}.svg`}
                        width={20}
                        height={20}
                        alt="ikona lokalizacji"
                      />
                      <span>Nowy Targ i okolice</span>
                    </div>
                  </li>

                  {/* Łącko */}
                  <li className="footer__nav-item">
                    <div className="footer__contact-link">
                      <Image
                        src={`/lokalizacja${iconSuffix}.svg`}
                        width={20}
                        height={20}
                        alt="ikona lokalizacji"
                      />
                      <span>Łącko i okolice</span>
                    </div>
                  </li>

                </ul>
              </nav>

            </div>
          </div>

          {/* Dolny pasek: Copyright i polityka */}
          <div className="footer__bottom">
            <span className="footer__bottom-copyright">
              Copyright © {new Date().getFullYear()} Wellfi. Wszelkie prawa zastrzeżone.
            </span>
            <nav className="footer__bottom-nav">
              <ul className="footer__bottom-list">
                <li className="footer__bottom-item">
                  <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
                </li>
              </ul>
            </nav>
          </div>

        </div>
      </Wrapper>
    </footer>
  );
};

export default Footer;