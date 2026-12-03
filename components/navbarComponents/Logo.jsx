import React from "react";
import Link from "next/link";
import Image from "next/image";

import "./Logo.scss";

const Logo = ({ active, ads }) => {
  const handleClick = (e) => {
    if (ads) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Zmiana źródła ikony bezpośrednio na podstawie stanu active
  const logoSrc = active ? "/secondary-logo.svg" : "/primary-light-logo.svg";

  return (
    <Link 
      href={ads ? "#" : "/"} 
      className={active ? "logo logo--active" : "logo"} 
      onClick={handleClick}
    >
      <Image 
        className="logo__icon" 
        alt="logo wellfi" 
        src={logoSrc} 
        width={42} 
        height={42}
      />
    </Link>
  );
};

export default Logo;