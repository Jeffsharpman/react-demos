import React from "react";

const Input = ({
  type = "text",
  id,
  name,
  placeholder,
  value,
  handleChange,
  min,
  className = "",
}) => {
  const inputProps = {
    type,
    id,
    name,
    placeholder,
    className: `w-full rounded-2xl border border-border bg-card/60 px-4 py-3 text-xs font-medium uppercase tracking-wider text-foreground placeholder:text-muted-foreground placeholder:opacity-60 outline-none backdrop-blur-md transition-all duration-300 focus:border-primary/60 focus:bg-card focus:ring-4 focus:ring-primary/15 shadow-sm ${className}`,
  };

  if (min !== undefined) {
    inputProps.min = min;
  }

  // Only make the input controlled when value is provided
  if (value !== undefined) {
    inputProps.value = value;
  }

  // Only attach onChange when a handler is provided
  if (handleChange !== undefined) {
    inputProps.onChange = handleChange;
  }

  return <input {...inputProps} />;
};

export default Input;
