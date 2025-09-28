import React from "react";
import { Link } from "react-router";
import Logo from "../../../../public/IDP-Logo.png";
const IDPLogo = () => {
  return (
    <Link to="/" className="block">
      <div className="flex items-center">
        {/* Logo Image only */}
        <img
          src={Logo}
          alt="Iraji Doctors Properties"
          className="w-10 sm:w-12 md:w-14 lg:w-16 transition-all duration-300 rounded-full"
        />
      </div>
    </Link>

    // <div>
    //   <Link to="/" className="block">
    //     <div className="flex items-center gap-0">
    //       {/* Responsive text size */}
    //       <span className="ml-1 text-sm md:text-sm lg:text-lg font-bold text-indigo-800">
    //         IDP
    //       </span>
    //     </div>
    //   </Link>
    // </div>
  );
};

export default IDPLogo;
