import React from 'react';
import './index.css';

const Button = ({ text, onClick, type = "button" }) => {
  return (
    <button
      className="crud-btn"
      type={type}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;