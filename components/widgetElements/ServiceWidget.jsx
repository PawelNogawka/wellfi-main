import React from "react";
import Button from "../formComponents/Button";
import "./ServiceWidget.scss";

const ServiceWidget = ({ 
  shortDescription, 
  duration, 
  schedule, 
  price, 
  bookingButtonText 
}) => {
  return (
    <div className="service-widget">
      <h3 className="service-widget__heading">Szczegóły masażu</h3>
      
      {shortDescription && (
        <p className="service-widget__text">
          {shortDescription}
        </p>
      )}

      {duration && (
        <div className="service-widget__box">
          <h4 className="service-widget__title">Czas trwania</h4>
          <span className="service-widget__span">{duration}</span>
        </div>
      )}

      {schedule && (
        <div className="service-widget__box">
          <h4 className="service-widget__title">Dostępność</h4>
          <span className="service-widget__span">{schedule}</span>
        </div>
      )}

      {price && (
        <div className="service-widget__box">
          <h4 className="service-widget__title">Cena</h4>
          <span className="service-widget__span">{price}</span>
        </div>
      )}

      <Button to='/kontakt' light>
        {bookingButtonText || "Zarezerwuj wizytę"}
      </Button>
    </div>
  );
};

export default ServiceWidget;