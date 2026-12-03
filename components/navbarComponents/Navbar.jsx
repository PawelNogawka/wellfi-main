"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

import DesktopNavbar from "./DesktopNavbar";
import MobileNav from "./MobileNav";
import Wrapper from "../uiComponents/Wrapper";

import "./Navbar.scss";

const Navbar = () => {
  const [active, setActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // <--- Nowy stan dla faktycznego scrolla
  const [activeHash, setActiveHash] = useState("");

  const pathname = usePathname();

  const isHomePage = pathname === "/";
  const isDojazdPage = pathname === "/dojazd";
  const isOfertaPage = pathname === "/oferta";
  const isSubpage = !isHomePage && !isDojazdPage && !isOfertaPage;

  const navLinks = [
    { href: "/", label: "Strona główna" },
    { href: "/oferta", label: "Oferta" },
    { href: "/dojazd", label: "Dojazd" },
    { href: "#faq", label: "FAQ" },
    { href: "/kontakt", label: "Kontakt" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // 1. Tło navbaru (Twoja dotychczasowa logika)
      if (isSubpage || window.scrollY > 0) {
        setActive(true);
      } else {
        setActive(false);
      }

      // 2. Cień pojawia się TYLKO wtedy, gdy faktycznie zescrollowano stronę (> 10px)
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, isSubpage]);

  useEffect(() => {
    const updateHash = () => {
      setActiveHash(window.location.hash);
    };

    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;

    if (hash) {
      const section = document.getElementById(hash.replace("#", ""));

      if (section) {
        setTimeout(() => {
          section.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 300);
      }
    }
  }, [pathname]);

  return (
    <header className={`navbar ${active ? "navbar--active" : ""} ${isScrolled ? "navbar--scrolled" : ""}`}>
      <Wrapper>
        <DesktopNavbar
          active={active}
          pathname={pathname}
          activeHash={activeHash}
          navLinks={navLinks}
        />

        <MobileNav
          active={active}
          pathname={pathname}
          activeHash={activeHash}
          navLinks={navLinks}
        />
      </Wrapper>
    </header>
  );
};

export default Navbar;