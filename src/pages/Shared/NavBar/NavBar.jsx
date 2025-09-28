import React from "react";
import { NavLink } from "react-router";
import IDPLogo from "../IDPLogo/IDPLogo";
import { FaPhone } from "react-icons/fa";

const NavBar = () => {
  const navItems = (
    <>
      <li>
        <NavLink
          to="/"
          className="text-indigo-800 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-gray-100 font-semibold text-sm md:text-sm lg:text-base"
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/allProducts"
          className="text-indigo-800 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-gray-100 font-semibold text-sm md:text-sm lg:text-base"
        >
          All Products
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/aboutUs"
          className="text-indigo-800 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-gray-100 font-semibold text-sm md:text-sm lg:text-base"
        >
          About Us
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/contactUs"
          className="text-indigo-800 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-gray-100 font-semibold text-sm md:text-sm lg:text-base"
        >
          Contact Us
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/privacy"
          className="text-indigo-800 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-gray-100 font-semibold text-sm md:text-sm lg:text-base"
        >
          Privacy Policy
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/dashboard"
          className="text-indigo-800 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-gray-100 font-semibold text-sm md:text-sm lg:text-base"
        >
          Dashboard
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="sticky top-0 z-50 bg-indigo-50 dark:bg-gray-900 shadow-md">
      <div className="navbar container mx-auto px-4">
        {/* Start */}
        <div className="navbar-start">
          {/* Dropdown only for small screens */}
          <div className="dropdown md:hidden">
            <label tabIndex={0} className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-indigo-800 dark:text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-compact dropdown-content mt-3 p-2 shadow rounded-box w-52 bg-indigo-50 dark:bg-gray-800"
            >
              {navItems}
            </ul>
          </div>
          <IDPLogo />
        </div>

        {/* Center */}
        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal px-1 md:space-x-3 lg:space-x-6">
            {navItems}
          </ul>
        </div>

        {/* End */}
        <div className="navbar-end flex items-center gap-2 md:gap-3">
          <a
            href="tel:+880123456789"
            className="flex items-center gap-1 md:gap-2 px-2 py-1 md:px-4 md:py-2 text-xs md:text-sm rounded-md bg-indigo-700 hover:bg-indigo-800 text-white font-medium transition"
          >
            <FaPhone className="w-3 h-3 md:w-4 md:h-4" />
            {/* <span className="md:text-xs lg:text-lg">Call Now</span> */}
          </a>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
