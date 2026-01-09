import React from 'react';
import './Button.css';

// Props:
// variant: 'primary', 'outline', or 'danger'
// onClick: function to run when clicked
// children: the text inside the button
const Button = ({ children, onClick, variant = 'primary', type = 'button' }) => {
  return (
    <button 
      className={`btn-component btn-${variant}`} 
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;