import React from "react";
import { FaGoogle } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const Button = ({ text, width, type, google }) => {
  return (
    <div>
      <button
        type={type}
        className={` lg:py-4 py-2 rounded-lg hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer hover:text-[#F79E02] bg-[#F79E02] raleway font-bold text-white duration-1000 transition  ${width} flex items-center justify-center gap-3`}
      >
        {google && <FcGoogle />} {text}
      </button>
    </div>
  );
};

export default Button;
