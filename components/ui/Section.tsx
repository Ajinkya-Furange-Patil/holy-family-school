import React from "react";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  bg?: "pearl" | "lavender" | "mint" | "ivory" | "seafoam" | "dark";
  title?: string;
  subtitle?: string;
  centeredTitle?: boolean;
  watermark?: boolean;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  bg = "pearl",
  title,
  subtitle,
  centeredTitle = true,
  watermark = false,
  children,
  className = "",
  ...props
}) => {
  const backgrounds = {
    pearl: "bg-pearl text-mid",
    lavender: "bg-lavender text-mid",
    mint: "bg-mint text-mid",
    ivory: "bg-ivory text-mid",
    seafoam: "bg-seafoam text-mid",
    dark: "bg-dark text-lavender",
  };

  const textColors = {
    pearl: "text-dark",
    lavender: "text-dark",
    mint: "text-dark",
    ivory: "text-dark",
    seafoam: "text-dark",
    dark: "text-pearl",
  };

  const combinedClassName = `py-[clamp(64px,8vw,120px)] px-6 relative overflow-hidden ${backgrounds[bg]} ${watermark ? "jesuit-watermark" : ""} ${className}`;

  return (
    <section className={combinedClassName} {...props}>
      <div className="max-w-7xl mx-auto relative z-10">
        {(title || subtitle) && (
          <div className={`mb-16 ${centeredTitle ? "text-center" : "text-left"}`}>
            {subtitle && (
              <p className="font-serif italic text-gold text-lg md:text-xl mb-3">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className={`text-3xl md:text-5xl ${textColors[bg]} ${centeredTitle ? "gold-underline" : ""}`}>
                {title}
              </h2>
            )}
            {title && centeredTitle && <div className="h-6" />}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};
