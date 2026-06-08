import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "standard" | "feature" | "dark" | "ivory";
  hoverEffect?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = "standard",
  hoverEffect = true,
  children,
  className = "",
  ...props
}) => {
  const baseStyles = "rounded-md p-8 shadow-card transition-smooth";
  
  const variants = {
    standard: "bg-pearl text-mid border-t-2 border-transparent hover:border-gold hover:shadow-hover hover:-translate-y-1",
    feature: "bg-mint text-mid border-l-4 border-gold hover:shadow-hover",
    dark: "bg-dark text-lavender hover:shadow-hover hover:-translate-y-1",
    ivory: "bg-ivory text-mid hover:shadow-hover border border-lavender/50",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${!hoverEffect ? "hover:translate-y-0 hover:shadow-card hover:border-transparent" : ""} ${className}`;

  return (
    <div className={combinedClassName} {...props}>
      {children}
    </div>
  );
};
