import React, { use, useContext, useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { BiLike } from "react-icons/bi";
import { TbCurrencyTaka } from "react-icons/tb";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";

const FeaturedPostDetails = () => {
  const { user } = use(AuthContext);
  console.log(user);
  const singlePost = useLoaderData();
  console.log(singlePost);
  const [likesCount, setLikesCount] = useState(singlePost?.likeCount || 0);
  const [showNumber, setShowNumber] = useState(false);
  const id = singlePost?._id;
  useEffect(() => {
    fetch("http://localhost:3000/featuredPost", {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({ id, likesCount }),
    });
    //  fetch("http://localhost:3000/featuredPost", {
    //   method: "POST",
    //   headers: {
    //     "content-type": "application/json",
    //   },
    //   body: JSON.stringify({ ...data, uid }),
    // })
  }, [likesCount, setLikesCount, id]);
  return (
    <div className="max-w-11/12 mx-auto raleway">
      <h2 className="rancho font-bold text-[#F79E02] text-right mt-4">
        {likesCount} People interested in
      </h2>
      <div className=" mt-12 md:p-20 p-6 bg-white rounded-2xl shadow-md text-center border border-gray-200">
        {/* Profile image */}
        <div className="flex justify-center mb-4">
          <img
            src={singlePost?.imageUrl}
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
          />
        </div>
        {/* Name & Title */}
        <h2 className="text-2xl font-semibold mb-4">{singlePost.name}</h2>
        <p className="text-gray-600 mb-4 ">
          {singlePost?.gender} · {singlePost?.age} years ·{" "}
          {singlePost?.profession}
        </p>

        <div className="mt-4 text-left space-y-6">
          <div className="flex justify-between">
            <span className="text-gray-600">Location</span>
            <span>{singlePost?.location} </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Budget</span>
            <div className="flex items-center gap-2">
              <TbCurrencyTaka size={20} />
              <span>{Number(singlePost?.rent).toLocaleString()} per month</span>
            </div>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Accommodation for</span>
            <span>{singlePost?.accommodationFor}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Ready to move</span>
            <span>{singlePost?.moveInDate}</span>
          </div>
        </div>

        <div className="flex justify-center md:flex-row flex-col gap-6 my-6 text-sm">
          <span className="flex items-center gap-4 text-gray-700">
            🚭 {singlePost?.smokingPreference}
          </span>
        </div>
        <div className="text-left">
          <h4 className="font-semibold text-xl my-4">Description</h4>
          <p className="text-gray-600">{singlePost?.description}</p>
        </div>
        <div
          className="flex justify-end items-end flex-col"
          onClick={() => {
            user?.email === singlePost?.email
              ? Swal.fire({
                  icon: "error",
                  title: `You can't like your own post`,
                })
              : setLikesCount(likesCount + 1);
            setShowNumber(true);
          }}
        >
          <div className=" badge flex items-center p-4 border-none hover:text-[#F79E02]   bg-[#F79E02] rounded-lg text-white font-bold hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer raleway  ">
            <div>Like</div>
            <BiLike />
          </div>
          <div
            className={`${
              showNumber ? "flex" : "hidden"
            }  badge  items-center p-4 border-none hover:text-[#F79E02]   bg-[#F79E02] rounded-lg text-white font-bold hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer rancho  `}
          >
            <div>{singlePost?.phone}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedPostDetails;
