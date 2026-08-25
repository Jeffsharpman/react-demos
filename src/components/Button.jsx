import React from "react";

const Button = ({
  value,
  handleClick,
  className = "",
  variant = "primary",
  ...props
}) => {
  const baseStyles =
    "rounded-2xl border px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed backdrop-blur-md shadow-lg";

  const variants = {
    primary:
      "bg-primary text-primary-foreground border-primary/40 hover:opacity-90 shadow-[0_0_20px_-5px_var(--color-primary)]",
    warning:
      "bg-warning text-warning-foreground border-warning/40 hover:opacity-90 shadow-[0_0_20px_-5px_var(--color-warning)]",
    destructive:
      "bg-destructive text-destructive-foreground border-destructive/40 hover:opacity-90 shadow-[0_0_20px_-5px_var(--color-destructive)]",
    outline:
      "bg-card/60 text-foreground border-border hover:bg-muted hover:border-primary/40",
    ghost:
      "bg-transparent text-foreground border-transparent hover:bg-muted shadow-none",
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {value}
    </button>
  );
};

export default Button;
