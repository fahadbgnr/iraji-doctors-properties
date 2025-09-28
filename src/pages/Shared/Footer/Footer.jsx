import React from "react";
import IDPLogo from "../IDPLogo/IDPLogo";
import { Link } from "react-router";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-gray-300 bg-indigo-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 shadow-inner w-full">
      <div className="container mx-auto px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo & Name */}
        <div className="flex items-start">
          <IDPLogo />
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-indigo-700 dark:text-indigo-400">
            Contact Us
          </h3>
          <p className="text-sm">Email: aminulislamfahad1@gmail.com</p>
          <p className="text-sm">Phone: +880 1959792191</p>
          <p className="text-sm">Dhaka, Bangladesh</p>
        </div>

        {/* Terms */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-indigo-700 dark:text-indigo-400">
            Legal
          </h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link
                to="/termCondition"
                className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
              >
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link
                to="/privacy"
                className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-indigo-700 dark:text-indigo-400">
            Follow Us
          </h3>
          <div className="flex space-x-4 text-2xl">
            <a
              href="https://github.com/fahadbgnr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/sheikhfahad01/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 dark:border-gray-700 mt-8 py-4 text-center text-sm text-gray-600 dark:text-gray-400">
        &copy; {new Date().getFullYear()}{" "}
        <span className="text-indigo-700 dark:text-indigo-400 font-medium">
          Iraji Doctors Properties
        </span>
        . All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
