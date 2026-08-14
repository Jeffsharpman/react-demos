import React from "react";

const Button = ({ value, handleClick }) => {
  return (
    <button
      type="button"
      onClick={handleClick}
      className="
        w-full rounded-lg
        bg-primary
        px-4 py-2.5
        text-sm font-semibold
        text-primary-foreground
        transition-all duration-200
        hover:brightness-95
        active:scale-[0.98]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary
        focus-visible:ring-offset-2
        sm:w-fit
      "
    >
      {value}
    </button>
  );
};

export default Button;
