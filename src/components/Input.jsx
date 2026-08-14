import React from "react";

const Input = ({
  type = "text",
  id,
  name,
  placeholder,
  value,
  handleChange,
}) => {
  const inputProps = {
    type,
    id,
    name,
    placeholder,
    className:
      "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20",
  };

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
