import React, { useContext } from "react";
import Button from "../components/Button";
import InputField from "../components/InputField";
import { AuthContext } from "../provider/AuthProvider";

const Login = () => {
  const { signInUser } = useContext(AuthContext);
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    console.log(data.entries());
    const { email, password } = Object.fromEntries(data.entries());
    // console.log(formEntries);
    signInUser(email, password)
      .then((result) => console.log(result))
      .catch((error) => console.log(error));
  };
  return (
    <div
      className={`bg-[url("https://i.ibb.co/VpwQNt2J/7.jpg")] bg-cover relative h-[calc(100vh-66px)]`}
    >
      <div className="w-full bg-gradient-to-t from-[#46344E] via-[#8c52a4] z-10  to-[#eea72b] absolute h-full opacity-60 "></div>
      <div className="absolute z-10 lg:top-1/5 lg:left-1/4 lg:p-20 top-30 px-4  rounded-2xl lg:w-1/2  w-full ">
        <div className="">
          <h1 className=" lg:text-4xl font-bold text-center rancho my-6 text-3xl">
            Log In
          </h1>
          <div className=" ">
            <form className="space-y-4 " onSubmit={handleLogin}>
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

              <Button text={"Log In"} width={"w-full"} type={"submit"}></Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
