import React from "react";
import Heading from "../headingComponents/Heading";
import Image from "next/image";

import "./SharedBanner.scss";

const SharedBanner = ({
  title = "Ofera Mobilnych Masaży Relaksacyjnych",
  breadcrumb = "Strona Główna / Oferta",
  icon = "/shared-banner-icon.svg"
}) => {
  return (
    <div className="shared-banner">
      <div className="shared-banner__container">
        <Image alt="" src={icon} width={48} height={48} />
        <Heading text={title} isWhite />
        <div className="shared-banner__localization">{breadcrumb}</div>
      </div>
    </div>
  );
};

export default SharedBanner;