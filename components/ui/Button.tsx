import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  href,
  variant = "primary",
  children,
  className = "",
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-bold text-[13px] tracking-[0.15em] uppercase rounded-sm px-8 py-3.5 transition-all duration-300 ease-out transform active:scale-95 focus:outline-none hover:-translate-y-[1px]";

  const variants = {
    primary: "bg-gold text-pearl hover:bg-gold-light hover:shadow-hover border border-transparent shadow-card",
    secondary: "border-2 border-gold text-gold hover:bg-gold hover:text-pearl bg-transparent",
    ghost: "border-2 border-lavender text-pearl hover:bg-lavender hover:text-dark bg-transparent",
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
};
