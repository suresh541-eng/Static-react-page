import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX, FiSearch } from "react-icons/fi";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-gray-900 text-white">
      
      <nav className="flex justify-between items-center px-6 py-4">
       
        <h1 className="text-2xl font-bold">Exomac</h1>

       
        <ul className="hidden md:flex space-x-6 font-medium">
          <NavLink to="/" className="hover:text-cyan-400">Home</NavLink>
          <NavLink to="/about" className="hover:text-cyan-400">About</NavLink>
          <NavLink to="/services" className="hover:text-cyan-400">Services</NavLink>
          <NavLink to="/work" className="hover:text-cyan-400">Work</NavLink>
          <NavLink to="/contact" className="hover:text-cyan-400">Contact Us</NavLink>
          <FiSearch />
        </ul>

       
        <button className="hidden md:block bg-white text-blue-600 px-4 py-2 rounded hover:bg-cyan-500 hover:text-white transition">
          Buy Now
        </button>

        {/*  Button (Mobile) */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

     
      {open && (
        <div className="md:hidden bg-gray-800 px-6 py-4 space-y-4">
          <NavLink to="/" className="block hover:text-cyan-400" onClick={() => setOpen(false)}>Homepage</NavLink>
          <NavLink to="/about" className="block hover:text-cyan-400" onClick={() => setOpen(false)}>About Us</NavLink>
          <NavLink to="/services" className="block hover:text-cyan-400" onClick={() => setOpen(false)}>Services</NavLink>
          <NavLink to="/work" className="block hover:text-cyan-400" onClick={() => setOpen(false)}>Work</NavLink>
          <NavLink to="/contact" className="block hover:text-cyan-400" onClick={() => setOpen(false)}>Contact Us</NavLink>

          <button className="w-full bg-white text-blue-600 px-4 py-2 rounded hover:bg-cyan-500 hover:text-white transition">
            Buy Now
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
