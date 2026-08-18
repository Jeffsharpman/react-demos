import React from "react";

const Button = ({ value, handleClick }) => {
  return (
    <button
      type="button"
      onClick={handleClick}
      className="
        rounded-lg border border-border bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-all hover:bg-accent hover:text-foreground active:scale-95
      "
    >
      {value}
    </button>
  );
};

export default Button;
