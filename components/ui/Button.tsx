import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'ghost' | 'pastelRed';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ className, variant = 'default', children, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variantClasses = {
    default: "bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500",
    destructive: "bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-500",
    outline: "border border-gray-300 bg-transparent hover:bg-gray-100 hover:text-gray-800 focus-visible:ring-gray-400",
    ghost: "hover:bg-gray-100 hover:text-gray-800",
    pastelRed: "bg-rose-200 text-rose-800 border border-rose-300 hover:bg-rose-300 hover:text-rose-900 focus-visible:ring-rose-500"
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} px-4 py-2 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;