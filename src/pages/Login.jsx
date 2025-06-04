import React, { useContext, useState } from "react";
import Button from "../components/Button";
import InputField from "../components/InputField";
import { AuthContext } from "../provider/AuthProvider";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const Login = () => {
  const { signInUser, signInWithGoogle } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location.state);
  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    console.log(data.entries());
    const { email, password } = Object.fromEntries(data.entries());

    signInUser(email, password)
      .then((result) => {
        Swal.fire({
          // icon: "error",
          icon: "success",
          title: "Welcome to Nest Mates",
          // text: "Something went wrong!",
        });
        navigate(location?.state ? location?.state : "/");
      })
      .catch((error) => {
        console.log(error.message);

        Swal.fire({ icon: "error", title: `${error?.message}` });
      });
  };
  const handleLoginWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        Swal.fire({
          // icon: "error",
          icon: "success",
          title: "Welcome to Nest Mates",
          // text: "Something went wrong!",
        });
        navigate(location?.state ? location?.state : "/");
      })
      .catch((error) =>
        Swal.fire({ icon: "error", title: `${error.message}` })
      );
  };
  return (
    <div
      className={` flex justify-center items-center bg-[url("https://i.ibb.co/VpwQNt2J/7.jpg")] bg-cover relative min-h-screen raleway  py-4`}
    >
      <div className="w-full absolute bg-gradient-to-t from-[#46344E] via-[#8c52a4] z-10  to-[#eea72b]  h-full opacity-60  "></div>
      <div className=" relative  z-20  px-4  rounded-2xl lg:w-1/2  w-full  ">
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
              <div className="relative">
                <InputField
                  legend={"Password"}
                  placeholder={"Enter Your Password"}
                  type={showPassword ? "text" : "password"}
                  name={"password"}
                ></InputField>
                <span
                  className="absolute top-11 right-5"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <IoMdEyeOff size={20} />
                  ) : (
                    <IoMdEye size={20} />
                  )}
                </span>
              </div>

              <Button text={"Log In"} width={"w-full"} type={"submit"}></Button>
            </form>
            <div className="mt-6" onClick={handleLoginWithGoogle}>
              <Button
                text={"Log in with Google"}
                width={"w-full"}
                type={""}
                google={true}
              ></Button>
            </div>
            <p className="text-center text-white font-medium mt-5">
              New to our website please,{" "}
              <Link to="/signUp">
                <span className="text-blue-400">Sign up</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
