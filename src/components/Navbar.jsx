import React, { use } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { Tooltip } from "react-tooltip";

const Navbar = () => {
  const { signOutUser, user } = use(AuthContext);
  const handleSignOUt = () => {
    signOutUser()
      .then((result) => console.log(result))
      .then((error) => console.log(error));
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/addToFindRoommate">Add to Find Roommate</NavLink>
      </li>
      <li>
        <NavLink to="/browseListings">Browse Listing</NavLink>
      </li>
      <li>
        <NavLink to="/myListings">My Listings</NavLink>
      </li>
      <li>
        <NavLink to="/login">Log In</NavLink>
      </li>
      <li>
        <NavLink to="/signup">sign up</NavLink>
      </li>
    </>
  );
  return (
    <div className=" bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25] ">
      <div className="navbar max-w-11/12 mx-auto  shadow-sm text-white">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content  bg-linear-to-l from-[#871E3F] via-[#062369] to-[#000A25] rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl rancho text-[#F79E02]">
            NestMates
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <Tooltip
            id="my-tooltip"
            anchorSelect=".my-anchor-element"
            className="z-50"
          >
            {user?.displayName}
          </Tooltip>
          <a className="my-anchor-element">
            <span className="btn" onClick={handleSignOUt}>
              Button
            </span>
          </a>
          {user?.email}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
