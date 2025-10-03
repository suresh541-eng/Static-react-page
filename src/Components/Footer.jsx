import React from "react";
import { FaTwitter } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { NavLink } from "react-router-dom";


function Footer() {
  return (
    <footer className="bg-[#181f28] text-gray-400 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:justify-between gap-12">

       
        <div className="flex flex-col gap-4 md:w-1/4">
          <span className="text-3xl font-bold text-blue-400">Exomac</span>
          <span className="mt-2">(+1) 212-946-2701</span>
          <span>hello@hasagency.com</span>
          <div className="flex gap-4 text-xl mt-2">
            <a href="#"><span><FaTwitter/></span></a>
            <a href="#"><span><FaFacebookF/></span></a>
            <a href="#"><span><FaInstagram/></span></a>
          </div>
        </div>

       
        <div className="flex-1 flex flex-col sm:flex-row sm:justify-between gap-10">
          <div>
           <NavLink to='/services'>
             <div className="text-white font-semibold mb-3">Services</div>
           </NavLink>
           <NavLink to='services'>
             <ul className="space-y-2">
              <li>Marketing</li>
              <li>SEO/SEM</li>
              <li>Development</li>
              <li>UX Design</li>
            </ul>
           </NavLink>
          </div>
          <div>
            <div className="text-white font-semibold mb-3">Products</div>
            <ul className="space-y-2">
              <li>Elementor Guru</li>
              <li>WooLentor Pro</li>
              <li>
                Plugins <span className="ml-2 bg-blue-400 text-xs text-white font-bold px-2 py-1 rounded">NEW</span>
              </li>
              <li>Page Builder</li>
            </ul>
          </div>
          <div>
            <NavLink to='/about'>
              <div className="text-white font-semibold mb-3">About</div>
            </NavLink>
           <NavLink to='/about'>
             <ul className="space-y-2">
              <li>Features</li>
              <li>Our Partners</li>
              <li>Affiliate Program</li>
              <li>Pricing</li>
            </ul>
           </NavLink>
          </div>
          <div>
           <NavLink to='/contact'>
             <div className="text-white font-semibold mb-3">Contact</div>
           </NavLink>
           <NavLink to='/contact'>
             <ul className="space-y-2">
              <li>Support Ticket</li>
              <li>Help Desk</li>
              <li>Live Chat</li>
              <li>FAQs</li>
            </ul>
           </NavLink>
          </div>
        </div>
      </div>

      
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
        © 2025 <span className="font-bold text-white">Exomac</span> Made with <span className="text-red-500">♥</span> by <span className="font-bold text-white">HasThemes.</span>
      </div>
    </footer>
  )
}

export default Footer
