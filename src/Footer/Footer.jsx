import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-6">
        
        {/* Logo & Description */}
        <div className="flex flex-col gap-3 md:w-1/3">
          <h1 className="text-2xl font-bold text-white"> Empulse</h1>
          <p className="">
            Empower your team, track your workforce, and simplify employee management.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-2 md:w-1/3">
          <h2 className="font-semibold text-lg mb-2 text-white">Quick Links</h2>
          <Link to="/dashboard" className="hover:text-white transition">
            Dashboard
          </Link>
          <Link to="/contact" className="hover:text-white transition">
            Contact Us
          </Link>
          <Link to="/login" className="hover:text-white transition">
            Login
          </Link>
          <Link to="/register" className="hover:text-white transition">
            Register
          </Link>
        </div>

        {/* Social Media */}
        <div className="flex flex-col gap-2 md:w-1/3">
          <h2 className="font-semibold text-lg mb-2 text-white">Follow Us</h2>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-white transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-white transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-white transition">
              <FaLinkedinIn />
            </a>
            <a href="#" className="hover:text-white transition">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="text-center text-sm py-4 border-t border-gray-100 mt-6">
        &copy; {new Date().getFullYear()} Empulse. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
