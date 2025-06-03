import React, { useEffect, useState } from "react";
import { LuCircle } from "react-icons/lu";
import { TbCurrencyTaka } from "react-icons/tb";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router";

const FeatureCard = ({ post }) => {
  const [truncateText, setTruncateText] = useState("");
  useEffect(() => {
    const thirtyWords = post?.description.split(" ").slice(0, 30).join(" ");
    setTruncateText(thirtyWords);
  }, [post?.description]);

  return (
    <div className="card bg-base-100 hover:scale-105 transition duration-1000">
      <div className="w-full ">
        <figure>
          <img
            className="w-full rounded-lg  h-72 "
            src={`${post?.imageUrl}`}
            alt="image"
          />
        </figure>
      </div>
      <div className="card-body relative ">
        <div className="absolute -top-4 space-x-3">
          <div className="bg-linear-to-r from-[#871E3F] to-[#000A25] badge border-none  text-[#F79E02] rancho font-bold md:p-4 p-2   ">
            {post?.location.split(",")[0]}
          </div>
          <div className="badge border-none bg-linear-to-r from-[#871E3F] to-[#000A25]   text-[#F79E02] rancho font-bold md:p-4 p-2 ">
            <TbCurrencyTaka size={20} />
            {Number(post?.rent).toLocaleString()}
          </div>
          <div className="badge border-none bg-linear-to-r from-[#871E3F] to-[#000A25]   text-[#F79E02] rancho font-bold md:p-4 p-2 ">
            {post?.Availability === "Yes" ? "Available" : "Not Available"}
          </div>
        </div>

        <h2 className="card-title raleway font-bold">{post?.title}</h2>
        <h2 className="card-title raleway font-bold">{post?.name}</h2>
        {/* <h2 className="card-title rancho font-bold">{post?.phone}</h2> */}

        <p className="flex items-center gap-2 raleway font-semibold">
          {post?.gender} <LuCircle className="font-bold" size={6} /> {post?.age}{" "}
          Years
        </p>
        <p className="text-justify raleway">{truncateText}...</p>
        <div className="card-actions justify-end ">
          <Link to={`/featuredPostDetails/${post?._id}`}>
            <div className=" badge flex items-center p-4 border-none hover:text-[#F79E02]   bg-[#F79E02] rounded-lg text-white font-bold hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer raleway  ">
              <div>See More</div>
              <FaArrowRight className="mt-1" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeatureCard;
