import React from "react";
import Link from "next/link";
import Button from "../formComponents/Button";
import Logo from "./Logo";

import "./DesktopNavbar.scss";

const DesktopNavbar = ({ active, pathname, navLinks = [] }) => {
  return (
    <nav
      className={
        active
          ? "desktop-nav desktop-nav--active"
          : "desktop-nav"
      }
    >
      <Logo active={active} />

      <ul
        className={
          active
            ? "desktop-nav__list desktop-nav__list--active"
            : "desktop-nav__list"
        }
      >
        {navLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <li key={link.label} className="desktop-nav__item">
              <Link
                href={link.href}
                className={`desktop-nav__link ${
                  isActive ? "desktop-nav__link--active" : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="desktop-nav__actions">
        {active ? (
          <Button to="/kontakt" dark>
            Zarezerwuj masaż
          </Button>
        ) : (
          <Button to="/kontakt" light>
            Zarezerwuj masaż
          </Button>
        )}
      </div>
    </nav>
  );
};

export default DesktopNavbar;