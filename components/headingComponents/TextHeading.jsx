import React from 'react';
import './TextHeading.scss';

const TextHeading = ({ children }) => {
  return (
    <h3 className="textHeading">
      {children}
    </h3>
  );
};

export default TextHeading;