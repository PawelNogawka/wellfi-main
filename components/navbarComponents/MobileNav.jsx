"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import Image from "next/image";
import { AiOutlineClose } from "@react-icons/all-files/ai/AiOutlineClose";

import "./MobileNav.scss";

const MobileNav = ({ active, pathname, ads, navLinks = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentPath = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const isAdsMassageSubpage = pathname && pathname.startsWith("/oferta/masaz/");
  // Usunięto "/dojazd" z poniższej listy, dzięki czemu /dojazd zachowuje się jak strona główna (reaguje na scroll)
  const isSubpage = pathname && (pathname.includes("/oferta/") || pathname.includes("/kontakt"));

  if (isAdsMassageSubpage) {
    return (
      <nav className={active ? "mobile-nav mobile-nav--active" : "mobile-nav"}>
        <Logo active={active} ads={ads} />
      </nav>
    );
  }

  const isActiveLink = (href) => {
    if (href === "/") return currentPath === "/";
    if (href.startsWith("#") || href.startsWith("/#")) return false;
    return currentPath === href;
  };

  const isNavActive = active || isSubpage;
  const hamburgerIcon = isNavActive ? "/menu-dark.svg" : "/menu-light.svg";

  return (
    <nav className={isNavActive ? "mobile-nav mobile-nav--active" : "mobile-nav"}>
      <Logo active={active} ads={ads} />

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Otwórz menu"
          className="mobile-nav__btn"
        >
          <Image width={56} height={56} src={hamburgerIcon} alt="Menu" />
        </button>
      )}

      <div className={`mobile-nav__overlay ${isOpen ? "mobile-nav__overlay--active" : ""}`}>
        <div className="mobile-nav__top-bar">
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Zamknij menu"
            className="mobile-nav__btn-close"
          >
            <AiOutlineClose size={28} />
          </button>
        </div>

        <ul className="mobile-nav__list">
          {navLinks.map((link, index) => (
            <li 
              key={link.label} 
              style={{ "--item-index": index }}
              className={`mobile-nav__item ${isOpen ? "mobile-nav__item--animate" : ""}`}
            >
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`mobile-nav__link ${isActiveLink(link.href) ? "mobile-nav__link--active" : ""}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-nav__footer">
          <a href="tel:+48570650222" className="mobile-nav__phone">
            +48 570 650 222
          </a>
          <span>Szczawnica • Pieniny • Podhale</span>
        </div>
      </div>
    </nav>
  );
};

export default MobileNav;