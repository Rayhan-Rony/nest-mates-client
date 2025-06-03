import React, { use, useEffect, useState } from "react";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";

const MyListings = () => {
  const { user } = use(AuthContext);
  // console.log(user?.email);
  const [userPost, setUserPost] = useState([]);
  useEffect(() => {
    fetch(`http://localhost:3000/browseListing/${user?.uid}`)
      .then((res) => res.json())
      .then((data) => {
        // console.log(data);
        setUserPost(data);
      });
  }, []);
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      console.log(result);
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/browseListing/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.deletedCount > 0) {
              setUserPost((prevPosts) =>
                prevPosts.filter((posts) => posts._id !== id)
              );
            }
          });

        Swal.fire({
          title: "Deleted!",
          text: "Your post has been deleted.",
          icon: "success",
        });
      }
    });
  };
  return (
    <div>
      <div className="w-11/12 mx-auto ">
        {userPost.length > 0 ? (
          <>
            <div>
              <h1 className="md:text-4xl text-2xl rancho font-bold text-[#F79E02] text-center py-14">
                All of your post is here
              </h1>
            </div>

            <div className="pb-24 raleway">
              {/* Table Header (Mimicking <thead>) */}
              {/* Using CSS Grid for column layout on larger screens, Flex for wrapping on smaller */}
              <div className="hidden md:grid grid-cols-[1.5fr_0.8fr_1fr_0.8fr] items-center text-base font-semibold border-b-2 border-base-300 py-3 px-4">
                <div className="col-span-1">Name</div>
                <div className="col-span-1 text-left">Rent</div>
                <div className="col-span-1 text-left">Current Status</div>
                <div className="col-span-1 text-right">Actions</div>
              </div>

              {/* here */}
              <div className="space-y-4 md:space-y-0">
                {/* Add vertical space between rows on mobile */}
                {userPost.map((post, index) => (
                  // Each "row" is now a div. Apply zebra striping based on index.
                  <div
                    key={post._id}
                    className={`
                ${index % 2 === 0 ? "bg-base-200" : "bg-base-100"}
                hover:bg-base-300
                p-4 md:px-4 md:py-3
                rounded-lg md:rounded-none
                shadow-sm md:shadow-none
                border border-gray-200 md:border-none
                md:grid md:grid-cols-[1.5fr_0.8fr_1fr_0.8fr] md:items-center
                flex flex-col md:flex-row
                gap-y-3 md:gap-y-0
              `}
                  >
                    {/* Name Column (Mimicking <td>) */}
                    <div className="flex items-center gap-3 md:col-span-1">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img src={post?.imageUrl} alt={post?.name} />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold text-lg">{post?.name}</div>
                        <div className="text-sm opacity-50">
                          {post?.location}
                        </div>
                      </div>
                    </div>

                    {/* Rent Column */}
                    <div className="md:col-span-1 text-lg font-medium md:text-left rancho">
                      <span className="md:hidden font-semibold text-gray-500">
                        Rent:{" "}
                      </span>
                      {Number(post?.rent).toLocaleString()}
                    </div>

                    {/* Current Status Column */}
                    <div className="md:col-span-1 text-lg font-medium md:text-left">
                      <span className="md:hidden font-semibold text-gray-500">
                        Status:{" "}
                      </span>
                      {post?.Availability === "Yes"
                        ? "Available"
                        : "Not Available"}
                    </div>

                    {/* Actions Column */}
                    <div className="md:col-span-1 flex justify-end gap-2">
                      <Link to={`/updatePage/${post?._id}`}>
                        <div className="badge flex items-center md:p-4 p-2 border-none hover:text-[#F79E02] bg-[#F79E02] rounded-lg text-white font-bold hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer raleway">
                          <div className="text-[12px] md:text-base">Update</div>
                        </div>
                      </Link>
                      <Link onClick={() => handleDelete(post._id)}>
                        <div className="badge flex items-center md:p-4 p-2 border-none hover:text-[#F79E02] bg-[#F79E02] rounded-lg text-white font-bold hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer raleway">
                          <div className="text-[12px] md:text-base">Delete</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="min-h-[calc(100vh-66px)] flex justify-center items-center">
            <h1 className="md:text-4xl text-2xl rancho font-bold text-[#F79E02] text-center py-14">
              You haven't posted any post yet.....
            </h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListings;
