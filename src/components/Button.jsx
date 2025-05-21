import React from "react";

const Button = ({ text, width, type }) => {
  return (
    <div>
      <button
        type={type}
        className={` lg:py-4 py-2 rounded-lg hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer hover:text-[#F79E02] bg-[#F79E02] raleway font-bold text-white duration-1000 transition  ${width}`}
      >
        {text}
      </button>
    </div>
  );
};

export default Button;
