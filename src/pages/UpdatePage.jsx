import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../provider/AuthProvider";
import { useParams } from "react-router";
import Swal from "sweetalert2";

const UpdatePage = () => {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  console.log(id);
  const {
    reset,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  useEffect(() => {
    if (user) {
      reset({ name: user?.displayName || " ", email: user?.email || " " });
    }
  }, [user, reset]);

  const onSubmit = (data) => {
    console.log(data);
    fetch(`http://localhost:3000/browseListing/${id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        // if (data.insertedId) {
        //   Swal.fire({
        //     title: "Thanks for your post.",
        //     icon: "success",
        //     draggable: true,
        //   });
        //   reset();
        // }
      });
  };

  console.log(watch("title")); // watch input value by passing the name of it
  return (
    <div className=" bg-[url('https://i.ibb.co/VYXMVhXy/images.jpg')]">
      <div className="w-11/12 mx-auto">
        <h1 className="md:text-4xl text-2xl rancho font-bold text-[#F79E02] text-center py-14">
          Update your post to find a perfect match
        </h1>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-6 pb-14"
        >
          {/* register your input into the hook by invoking the "register" function */}
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter your post  title"
              type="text"
              {...register("title")}
              className=" bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter your location"
              type="text"
              {...register("location")}
              className=" bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter rent amount in taka"
              type="number"
              {...register("rent")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <select
              {...register("gender")}
              defaultValue={""}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            >
              <option value="" disabled>
                Gender
              </option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter your profession name"
              type="text"
              {...register("profession")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter your age"
              type="number"
              {...register("age")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <select
              {...register("accommodationFor")}
              defaultValue={""}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            >
              <option value="" disabled>
                Select Room Type
              </option>
              <option value="Single">Single</option>
              <option value="Shared">Shared</option>
            </select>
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <select
              {...register("smokingPreference")}
              defaultValue={""}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            >
              <option value="" disabled>
                Smoking Preferences
              </option>

              <option value="Smoker">Smoker</option>
              <option value="Non Smoker">Non smoker</option>
            </select>
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter a short description"
              type="text"
              {...register("description")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter Your phone number"
              type="tel"
              {...register("phone")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter Photo URL"
              type="text"
              {...register("imageUrl")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter you are interested in"
              type="text"
              {...register("interests")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>

          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              {...register("moveInDate")}
              type="date"
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              type="email"
              {...register("email")}
              value={user?.email || " "}
              readOnly
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              type="text"
              value={user?.displayName || " "}
              readOnly
              {...register("name")}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>

          {/* <input
          type="text"
          {...register("name", { required: true })}
          className="border"
        /> */}
          <div className="flex items-center gap-4 text-white">
            Availability
            <label className="flex items-center gap-2">
              <input
                {...register("Availability")}
                type="radio"
                value="Yes"
                className="border"
              />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input
                className="border "
                {...register("Availability")}
                type="radio"
                value="No"
              />
              No
            </label>
          </div>
          {/* include validation with required or other standard HTML validation rules */}

          {/* errors will return when field validation fails  */}
          {errors.exampleRequired && <span>This field is required</span>}
          <input
            type="submit"
            value={"Update To Find Roommate"}
            className=" lg:py-4 py-2 rounded-lg hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer hover:text-[#F79E02] bg-[#F79E02] raleway font-bold text-white duration-1000 transition  ${width} flex items-center justify-center gap-3"
          />
        </form>
      </div>
    </div>
  );
};

export default UpdatePage;
