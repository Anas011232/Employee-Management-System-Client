import React, { useContext, useState } from "react";
import { FaBars, FaTimes, FaUserCircle } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../Authentication/AuthContext";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);

 

  // Default links
  const navLinks = (
    <>
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${
            isActive
              ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              : "hover:text-indigo-500"
          }`
        }
      >
        Dashboard
      </NavLink>
      <NavLink
        to="/contact-us"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${
            isActive
              ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              : "hover:text-indigo-500"
          }`
        }
      >
        Contact Us
      </NavLink>
    </>
  );

  // HR links
  const hrLinks = user?.role === "HR" && (
    <NavLink
      to="/dashboard/employee-list"
      className={({ isActive }) =>
        `px-4 py-2 rounded-lg transition ${
          isActive
            ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
            : "hover:text-indigo-500"
        }`
      }
    >
      Employee List
    </NavLink>
  );

  // Employee links
  const employeeLinks = user?.role === "employee" && (
    <>
      <NavLink
        to="/dashboard/work-sheet"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${
            isActive
              ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              : "hover:text-indigo-500"
          }`
        }
      >
        Work Sheet
      </NavLink>
      <NavLink
        to="/dashboard/payment-history"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${
            isActive
              ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              : "hover:text-indigo-500"
          }`
        }
      >
        Payment History
      </NavLink>
    </>
  );

  // Admin links
  const adminLinks = user?.role === "Admin" && (
    <>
      <NavLink
        to="/dashboard/all-employee-list"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${
            isActive
              ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              : "hover:text-indigo-500"
          }`
        }
      >
        All Employees
      </NavLink>
      <NavLink
        to="/dashboard/payroll"
        className={({ isActive }) =>
          `px-4 py-2 rounded-lg transition ${
            isActive
              ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
              : "hover:text-indigo-500"
          }`
        }
      >
        Payroll
      </NavLink>
    </>
  );

  return (
    
    <nav className="sticky top-0 z-50 bg-white shadow-md w-full">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo left-aligned */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent flex-shrink-0"
        >
          <img src="/logo.png" alt="Logo" width={50} /> eMpulse
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4 flex-grow justify-end">
          {navLinks}
          {hrLinks}
          {employeeLinks}
          {adminLinks}

          

          {!user ? (
            <div className="flex gap-2 ml-4">
              <Link
                to="/register"
                className="px-3 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:scale-105 transition"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="px-3 py-2 border border-indigo-500 text-indigo-500 rounded-lg hover:bg-indigo-500 hover:text-white transition"
              >
                Login
              </Link>
            </div>
          ) : (
            <div className="relative ml-4">
              <button
                onClick={() => setDropdown(!dropdown)}
                className="flex items-center gap-2 focus:outline-none"
              >
                {user?.photoURL ? (
                  <img
                    src={user?.photoURL}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-indigo-500 hover:scale-110 transition"
                  />
                ) : (
                  <FaUserCircle className="w-10 h-10 text-indigo-500 hover:scale-110 transition" />
                )}
              </button>

              {dropdown && (
                <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-lg py-2 z-50 animate-fadeIn">
                  <button
                    onClick={signOutUser}
                    className="block w-full text-left px-4 py-2 hover:bg-indigo-100 text-gray-700"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-indigo-500"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg p-4 flex flex-col gap-4 animate-slideDown">
          {navLinks}
          {hrLinks}
          {employeeLinks}
          {adminLinks}

          {!user ? (
            <>
              <Link
                to="/register"
                className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg shadow text-center"
              >
                Register
              </Link>
              <Link
                to="/login"
                className="px-4 py-2 border border-indigo-500 text-indigo-500 rounded-lg text-center hover:bg-indigo-500 hover:text-white transition"
              >
                Login
              </Link>
            </>
          ) : (
            <button
              onClick={signOutUser}
              className="px-4 py-2 bg-red-500 text-white rounded-lg shadow text-center"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
