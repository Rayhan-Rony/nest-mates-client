import React from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";

const SignUp = () => {
  return (
    <div>
      <div
        className={`bg-[url("https://i.ibb.co/VpwQNt2J/7.jpg")] bg-cover relative h-[calc(100vh-66px)]`}
      >
        <div className="w-full bg-gradient-to-t from-[#46344E] via-[#8c52a4] z-10  to-[#eea72b] absolute h-full opacity-60 ">
          {/* bg-[#46344E] */}
        </div>
        <div className="absolute z-10 lg:top-1/12 lg:left-1/4 lg:p-20 top-20 px-4 rounded-2xl lg:w-1/2  w-full ">
          <div className="">
            <h1 className=" lg:text-4xl font-bold text-center rancho my-6 text-3xl">
              Sign Up
            </h1>

            <div className=" ">
              <form className="space-y-4">
                <InputField
                  className=""
                  legend={"Name"}
                  placeholder={"Enter Your Name"}
                  type={"text"}
                  name={"name"}
                ></InputField>
                <InputField
                  className=""
                  legend={"Email"}
                  placeholder={"Enter Your Email"}
                  type={"text"}
                  name={"email"}
                ></InputField>
                <InputField
                  legend={"Password"}
                  placeholder={"Enter Your Password"}
                  type={"password"}
                  name={"password"}
                ></InputField>
                <InputField
                  legend={"Photo"}
                  placeholder={"Enter Your Photo URL"}
                  type={"text"}
                  name={"photo"}
                ></InputField>

                <Button
                  text={"Sign Up"}
                  width={"w-full"}
                  type={"submit"}
                ></Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
