import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import Button from "../components/Button";
import { AuthContext } from "../provider/AuthProvider";

const AddToFindRoommate = () => {
  const { user } = useContext(AuthContext);
  // console.log(user);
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

  const onSubmit = (data) => console.log(data);

  console.log(watch("title")); // watch input value by passing the name of it
  return (
    <div className=" bg-[url('https://i.ibb.co/VYXMVhXy/images.jpg')]">
      <div className="w-11/12 mx-auto">
        <h1 className="md:text-4xl text-2xl rancho font-bold text-[#F79E02] text-center py-14">
          Add your post to find a perfect match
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
              {...register("title", { required: true })}
              className=" bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter your location"
              type="text"
              {...register("location", { required: true })}
              className=" bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter rent amount in taka"
              type="number"
              {...register("amount", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <select
              {...register("roomType", { required: true })}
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
              {...register("preferences", { required: true })}
              defaultValue={""}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            >
              <option value="" disabled>
                Select Preferences
              </option>
              <option value="Pets">Pets</option>
              <option value="Smoking">Smoking</option>
              <option value="NightOwls">Night Owls</option>
            </select>
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter a short description"
              type="text"
              {...register("description", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter Your phone number"
              type="tel"
              {...register("description", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter Photo URL"
              type="text"
              {...register("photo", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          {/* <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
          <input
            placeholder="Enter Your phone number"
            type="tel"
            {...register("description", { required: true })}
            className="bg-white p-3 rounded-sm focus:outline-none w-full"
          />
        </div> */}
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              type="email"
              {...register("email", { required: true })}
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
              {...register("name", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>

          {/* <input
          type="text"
          {...register("name", { required: true })}
          className="border"
        /> */}
          <div className="flex items-center gap-4 text-white">
            <label className="flex items-center gap-2">
              <input
                {...register("Availability", { required: true })}
                type="radio"
                value="Yes"
                className="border"
              />
              Yes
            </label>
            <label className="flex items-center gap-2">
              <input
                className="border "
                {...register("Availability", { required: true })}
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
            value={"Add To Find Roommate"}
            className=" lg:py-4 py-2 rounded-lg hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer hover:text-[#F79E02] bg-[#F79E02] raleway font-bold text-white duration-1000 transition  ${width} flex items-center justify-center gap-3"
          />
          {/* <Button
          text={"Add To Find Roommate"}
          width={"w-full"}
          type={"submit"}
        ></Button> */}
        </form>
      </div>
    </div>
  );
};

export default AddToFindRoommate;
