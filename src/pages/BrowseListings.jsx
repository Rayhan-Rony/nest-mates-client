import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link, useLoaderData } from "react-router";

const BrowseListings = () => {
  const allListings = useLoaderData();
  console.log(allListings);
  return (
    <div>
      <div className="w-11/12 mx-auto ">
        <h1 className="md:text-4xl text-2xl rancho font-bold text-[#F79E02] text-center py-14">
          Your Next Roommate Awaits
        </h1>
        <div className="overflow-x-auto pb-24">
          <table className="table table-zebra ">
            {/* head */}
            <thead className="text-base">
              <tr>
                <th>Name</th>
                <th className="md:table-cell hidden">Rent</th>
                <th className="md:table-cell hidden">Current Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* row  */}
              {allListings.map((listing) => (
                <tr key={listing._id} className="hover:bg-base-300">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img src={listing?.imageUrl} alt={listing?.name} />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{listing?.name}</div>
                        <div className="text-sm opacity-50">
                          {listing?.location}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="md:table-cell hidden">
                    {Number(listing?.rent).toLocaleString()}
                  </td>
                  <td className="md:table-cell hidden">
                    {listing?.Availability === "Yes"
                      ? "Available"
                      : "Not Available"}
                  </td>
                  <th>
                    <div className="flex justify-end ">
                      {/* `/featuredPostDetails/${post?._id}` */}
                      <Link to={`/featuredPostDetails/${listing?._id}`}>
                        <div className=" badge flex items-center md:p-4 p-1 border-none hover:text-[#F79E02]   bg-[#F79E02] rounded-lg text-white font-bold hover:bg-linear-to-r from-[#871E3F] to-[#000A25] hover:cursor-pointer raleway  ">
                          <div className="text-[10px] md:text-base">
                            See More
                          </div>
                          <FaArrowRight className="md:block hidden mt-1" />
                        </div>
                      </Link>
                    </div>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BrowseListings;
