import React, { use, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { Tooltip } from "react-tooltip";
import { RxAvatar } from "react-icons/rx";
import { MdOutlineDarkMode } from "react-icons/md";
import { ThemesContext } from "../provider/ThemesProvider";

const Navbar = () => {
  const { signOutUser, user } = use(AuthContext);
  const { darkTheme, setDarkTheme } = use(ThemesContext);
  const [imageHover, setImageHover] = useState(false);
  const handleSignOUt = () => {
    signOutUser()
      .then((result) => console.log(result))
      .then((error) => console.log(error));
    setImageHover(false);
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
      {user?.email ? (
        <></>
      ) : (
        <>
          <li>
            <NavLink to="/login">Log In</NavLink>
          </li>
          <li>
            <NavLink to="/signup">Sign up</NavLink>
          </li>
        </>
      )}
      {/* <MdOutlineDarkMode className="mt-1" size={24} />s */}
      <li onClick={() => setDarkTheme(!darkTheme)}>
        <btn className="btn btn-ghost">
          {" "}
          {darkTheme ? "☀️ Light" : "🌙 Dark"}
        </btn>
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
          <Link
            to={"/"}
            className="btn btn-ghost text-xl rancho text-[#F79E02]"
          >
            NestMates
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 ">{links}</ul>
        </div>
        <div className="navbar-end relative ">
          {user && (
            <Tooltip
              id="my-tooltip"
              anchorSelect=".my-anchor-element"
              className="z-50"
            >
              {user?.displayName}
            </Tooltip>
          )}

          <div className="my-anchor-element  ">
            <div>
              <div className="avatar ">
                <div className="md:w-12 w-9 rounded-full  ">
                  {user ? (
                    <>
                      <img
                        src={user?.photoURL}
                        alt={user?.displayName}
                        onMouseEnter={() => setImageHover(true)}
                        // onMouseLeave={() => setImageHover(false)}
                      />
                    </>
                  ) : (
                    <RxAvatar size={42} />
                  )}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`absolute cursor-pointer   px-2 py-1 md:right-14 right-9  ${
              imageHover ? "top-2 " : "-top-20 "
            } z-100 bg-[#1D232A] font-bold rounded-sm transition-all duration-1000  `}
          >
            <div>
              <p
                onClick={handleSignOUt}
                className="text-white md:text-base text-sm"
              >
                Log Out
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
