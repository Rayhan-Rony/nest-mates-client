import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";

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
  const uid = user?.uid;
  const onSubmit = (data) => {
    console.log({ uid, ...data });
    fetch("http://localhost:3000/featuredPost", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ ...data, uid }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          Swal.fire({
            title: "Thanks for your post.",
            icon: "success",
            draggable: true,
          });
          reset();
        }
      });
  };

  console.log(watch("title")); // watch input value by passing the name of it
  //   {
  //     "imageUrl": "https://placehold.co/400x300/46344E/F79E02?text=Imran",
  //     "name": "Imran Ali",
  //     "gender": "Male",
  //     "age": 30,
  //     "location": "Dhaka, Mirpur 1",
  //     "rent": "৳ 11,000",
  //     "description": "IT professional looking for a male roommate. I'm neat, responsible, and enjoy a quiet evening after work. I'm into fitness and occasionally go for runs. Prefer someone who is mature and respectful of shared boundaries.",
  //     "interests": ["Fitness", "Tech", "Running", "Documentaries"],
  //     "profession": "IT Professional",
  //     "accommodationFor": "Single",
  //     "moveInDate": "July 31",
  //     "smokingPreference": "Non-smoker",
  //     "readyToMove": true
  //   }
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
              {...register("rent", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <select
              {...register("gender", { required: true })}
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
              {...register("profession", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter your age"
              type="number"
              {...register("age", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <select
              {...register("accommodationFor", { required: true })}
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
              {...register("smokingPreference", { required: true })}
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
              {...register("description", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter Your phone number"
              type="tel"
              {...register("phone", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter Photo URL"
              type="text"
              {...register("imageUrl", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              placeholder="Enter you are interested in"
              type="text"
              {...register("interests", { required: true })}
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>

          <div className="rounded-sm p-[1px] bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25]">
            <input
              {...register("moveInDate", { required: true })}
              type="date"
              className="bg-white p-3 rounded-sm focus:outline-none w-full"
            />
          </div>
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
            Availability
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
