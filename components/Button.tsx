import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "font-mono font-bold uppercase tracking-wider py-3 px-6 transition-all duration-300 clip-path-polygon focus:outline-none";
  
  const variants = {
    primary: "bg-arc-orange text-black hover:bg-white hover:text-arc-orange",
    secondary: "bg-white text-black hover:bg-arc-gray hover:text-white",
    outline: "border-2 border-arc-orange text-arc-orange hover:bg-arc-orange hover:text-black"
  };

  const width = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${width} ${className}`}
      style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;