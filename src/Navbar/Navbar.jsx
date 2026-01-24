import React from "react";
import { NavLink } from "react-router-dom";

export const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink to="/" className="border-2 rounded-lg lg:px-4 text-lg lg:text-xl">Home</NavLink>
      </li>
      <li>
        <NavLink className="border-0 rounded-lg lg:px-4 lg:py-4 text-lg lg:text-xl border-b-transparent" to="/listedBooks">Listed Books</NavLink>
      </li>
      <li></li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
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
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow justify-start"
          >
            {links}
          </ul>
        </div>
        <a href="/" className="btn btn-ghost md:text-xl lg:text-2xl font-bold font-stretch-extra-expanded lg:px-4 lg:py-6">
          Book Wolf
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2 items-center">
          {links}
        </ul>
      </div>
      <div className="navbar-end gap-5">
        <a className="btn border-2 rounded-lg lg:px-6 lg:py-6 lg:text-lg bg-green-500">
          Sign In
        </a>
        <a className="btn border-2 rounded-lg lg:px-6 lg:py-6 lg:text-lg bg-blue-500">
          Sign Up
        </a>
      </div>
    </div>
  );
};
