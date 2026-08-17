import React, { useState } from "react";

const UseForm = () => {
  const [formInput, setFormInput] = useState({});

    const handleInput = ({ key, value }) => {
      setFormInput({...formInput, key: value})
  };
  return <div>UseForm</div>;
};

export default UseForm;
