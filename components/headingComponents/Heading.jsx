import React from 'react';
import './Heading.scss';

const Heading = ({ text = "", isWhite = false, size = "big" }) => {
  // Dzielimy tekst na słowa i wyznaczamy połowę
  const words = text.split(" ");
  const midpoint = Math.ceil(words.length / 2);
  
  const firstHalf = words.slice(0, midpoint).join(" ") + (words.length > 1 ? " " : "");
  const secondHalf = words.slice(midpoint).join(" ");

  // Dobieramy klasy na podstawie flag
  const variantClass = isWhite ? 'heading--white' : 'heading--black';
  const sizeClass = size === 'small' ? 'heading--small' : 'heading--big';

  return (
    <h1 className={`heading ${variantClass} ${sizeClass}`}>
      <span className="heading__first">{firstHalf}</span>
      <span className="heading__second">{secondHalf}</span>
    </h1>
  );
};

export default Heading;