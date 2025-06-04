import React, { use, useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { AuthContext } from "../provider/AuthProvider";
import { Link, useLocation, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { IoMdEyeOff } from "react-icons/io";
import { IoMdEye } from "react-icons/io";

const SignUp = () => {
  const { signUpUser, signInWithGoogle, updateUser, setUser } =
    use(AuthContext);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location.state);

  const handleSignUp = (e) => {
    e.preventDefault();
    console.log("oi");
    const form = e.target;
    const data = new FormData(form);
    const { name, email, photo, password } = Object.fromEntries(data.entries());
    console.log(name, email, photo, password);
    const regex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!regex.test(password)) {
      Swal.fire({
        icon: "error",
        title:
          "Password Must have an Uppercase, a Lowercase and at least 6 character",
      });
      return;
    }
    signUpUser(email, password)
      .then((result) => {
        Swal.fire({ icon: "success", title: "Welcome to Nest Mates" });
        console.log(result);
        form.reset();

        if (result?.user) {
          updateUser({ displayName: name, photoURL: photo })
            .then((updateResult) => {
              const updatedUser = {
                ...result.user,
                displayName: name,
                photoURL: photo,
              };
              setUser(updatedUser);
              console.log("update");
              navigate(location?.state ? location?.state : "/");
            })
            .catch((error) => {
              Swal.fire({ icon: "error", title: `${error.message}` });
            });
        }
      })
      .catch((error) => {
        Swal.fire({ icon: "error", title: `${error.message}` });
      });
  };
  const handleLoginWithGoogle = () => {
    signInWithGoogle()
      .then((result) => {
        Swal.fire({ icon: "success", title: "Welcome to Nest Mates" });
        navigate(location?.state ? location?.state : "/");
        setUser(result?.user);
      })
      .catch((error) =>
        Swal.fire({ icon: "error", title: `${error.message}` })
      );
  };
  return (
    <div>
      <div
        className={`bg-[url("https://i.ibb.co/VpwQNt2J/7.jpg")] bg-cover relative min-h-[calc(100vh-66px)] flex justify-center items-center py-4`}
      >
        <div className="w-full bg-gradient-to-t from-[#46344E] via-[#8c52a4] z-10  to-[#eea72b] absolute h-full opacity-60 "></div>
        <div className="relative z-20  px-4 rounded-2xl lg:w-1/2  w-full ">
          <div className="">
            <h1 className=" lg:text-4xl font-bold text-center rancho my-6 text-3xl">
              Sign Up
            </h1>

            <div className=" ">
              <form className="space-y-4" onSubmit={handleSignUp}>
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
              <div className="mt-6" onClick={handleLoginWithGoogle}>
                <Button
                  text={"Log in with Google"}
                  width={"w-full"}
                  type={""}
                  google={true}
                ></Button>
              </div>
              <p className="text-center text-white font-medium mt-5">
                Already have an account? please,{" "}
                <Link to="/logIn">
                  <span className="text-blue-400">Log In</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
