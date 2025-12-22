import React from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.jpeg"; // ✅ logo image

const Header = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* HEADER */}
    <header className="fixed top-0 left-0 z-50 w-full h-33 bg-blue-900 text-white shadow-md">
  <div className="flex items-center justify-between max-w-7xl mx-auto px-4 h-full">
    {/* Adjust px-6 to px-4 or px-2 */}
    {/* header content */}
  
  

          
          {/* LEFT: LOGO IMAGE + SCHOOL NAME */}
          <Link to="/" className="flex items-center gap-4">
            
            {/* LOGO IMAGE */}
            <img
  src={logo}
  alt="School Logo"
  className="w-30 h-30 -ml-2 rounded-full object-cover bg-white p-1"
/>

            {/* SCHOOL NAME */}
            <div>
              <h1 className="text-2xl font-bold tracking-wide">
                NLVRGSRV School              </h1>
              <p className="text-sm text-blue-00">
                School Management System
              </p>
            </div>
          </Link>

          {/* RIGHT: LOGIN BUTTON */}
          <button
            onClick={() => navigate("/select-role")}
            className="px-6 py-3 text-sm font-semibold rounded-lg bg-white text-blue-900 hover:bg-blue-100 transition-all"
          >
            Login
          </button>
        </div>
      </header>

      {/* SPACER (FOR FIXED HEADER HEIGHT) */}
      <div className="h-28"></div>
    </>
  );
};

export default Header;
