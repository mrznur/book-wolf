import React from "react";

export const Navbar = () => {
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
            <li>
              <a href="" className="text-xl ">
                Home
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-xl"
              >
                Listed Books
              </a>
            </li>
            <li>
              <a
                href=""
                className="text-xl"
              >
                Pages To Read
              </a>
            </li>
          </ul>
        </div>
        <a className="btn btn-ghost text-2xl font-bold font-stretch-extra-expanded">
          Book Wolf
        </a>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-5 items-center">
          <li>
            <a href="" className="border-2 rounded-lg px-4 text-xl ">
              Home
            </a>
          </li>
          <li>
            <a
              href=""
              className="border-0 rounded-lg px-6 py-4 text-xl border-b-transparent"
            >
              Listed Books
            </a>
          </li>
          <li>
            <a
              href=""
              className="border-0 rounded-lg px-6 py-4 text-xl border-b-transparent"
            >
              Pages To Read
            </a>
          </li>
        </ul>
      </div>
      <div className="navbar-end gap-5">
        <a className="btn border-2 rounded-lg px-6 py-4 text-lg bg-green-500">
          Sign In
        </a>
        <a className="btn border-2 rounded-lg px-6 py-4 text-lg bg-blue-500">
          Sign Up
        </a>
      </div>
    </div>
  );
};
