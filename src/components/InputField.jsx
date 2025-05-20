import React from "react";

const InputField = ({ legend, placeholder, name, type }) => {
  return (
    <div>
      <fieldset className="fieldset   rounded-box  ">
        <legend className="fieldset-legend">{legend}</legend>
        <input
          type={type}
          className="bg-white p-3 rounded-sm focus:outline-none"
          name={name}
          placeholder={placeholder}
        />
      </fieldset>
    </div>
  );
};

export default InputField;
