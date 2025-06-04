import React from "react";
import { DiVisualstudio } from "react-icons/di";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex justify-center items-center p-5">
      <div className=" space-y-5">
        <h1 className="text-5xl text-center raleway font-bold">404</h1>
        <p className="text-2xl">
          Error happen.The page you have trying to access is forbidden or not
          found
        </p>
        <div className="flex justify-center">
          <Link to={"/"}>
            {" "}
            <button className="btn flex items-center p-4 border-none hover:text-[#F79E02]   bg-[#F79E02] rounded-lg text-white font-bold hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer raleway  ">
              Go Back to Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
