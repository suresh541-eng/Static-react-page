import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaMapLocationDot } from 'react-icons/fa6';
import { MdMessage } from 'react-icons/md';
import { BsMailbox2Flag } from 'react-icons/bs';

const Contact = () => {
  return (
    <div> 
        
        
    <div
      className="relative w-full h-44 md:h-100 flex items-center justify-center"
      style={{
        backgroundImage: "url('f1.png')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
     >
     
      <div className="absolute inset-0 bg-opacity-50 bg-blue-400/30  rounded-lg"></div>

     
      <div className="relative z-10 w-full px-4 flex flex-col items-center text-center">
        <h1 className="text-white text-2xl md:text-4xl font-bold mb-3">
         We are an agency located in New York
        </h1>
        
        <nav className="flex items-center justify-center gap-2 text-white font-medium text-lg">
         <NavLink to='/'>
           <span>Home</span>
         </NavLink>
          <span className="mx-1">&gt;</span>
          <span className="text-blue-200">Contact</span>
        </nav>
      </div>
    </div>
    

    <section className="bg-gray-50 py-16 px-6 md:px-16">
          <div className="max-w-6xl mx-auto text-center mb-12">
           
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
             We are a full-service creative agency
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
             Our team of designers, developers and creatives are perfectionists who love what they do and love where they work
            </p>
          </div>
    
         
          <div className="grid gap-8 md:grid-cols-3">
            
            <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg  transition hover:border">
              <FaMapLocationDot  className="text-blue-600 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Our Locations</h3>
              <p className="text-gray-500 mb-4 text-center">
               110 W 34th St, NYC. <br />
                67 Madison Avenue.
              </p>
             
            </div>
    
            
            <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition hover:border">
              <MdMessage className="text-blue-600 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Give Us A Call</h3>
              <p className="text-gray-500 mb-4 text-center">
                (+1) 012-345-6789 <br />
                (+1) 012-345-6789
              </p>
              
            </div>
    
            
            <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition hover:border">
              <BsMailbox2Flag className="text-blue-600 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Help Desk</h3>
              <p className="text-gray-500 mb-4 text-center">
               demo@yourmail.com <br />
                demo@yourmail.com
              </p>
              
            </div>
          </div>
        </section>
    

     <div className="py-14 px-4 flex justify-center items-center bg-white">
      <div className="w-full max-w-5xl rounded-xl shadow-2xl overflow-hidden bg-white">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.9050151158325!2d-73.97284414913436!3d40.75736677922673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f364e44ded%3A0x3e264797cb2f3f1a!2s601%20Lexington%20Ave%2C%20153%20E%2053rd%20St%2C%20New%20York%2C%20NY%2010022%2C%20USA!5e0!3m2!1sen!2sin!4v1696336030422!5m2!1sen!2sin"
          width="100%"
          height="420"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-[280px] sm:h-[360px] md:h-[420px]">

          </iframe>
      </div>
    </div>


    <div className="bg-gray-50 min-h-screen flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-gray-900">
          Let’s talk about your project
        </h2>
        <p className="text-center text-base md:text-lg mb-8 text-gray-400">
          We have made it easy for clients to reach us and get their solutions weaved
        </p>
        <form className="space-y-7">
          <div className="flex flex-col md:flex-row gap-7">
            <input
              type="text"
              placeholder="Your Name *"
              className="px-5 py-4 rounded-lg bg-gray-100 w-full md:w-1/2 outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email *"
              className="px-5 py-4 rounded-lg bg-gray-100 w-full md:w-1/2 outline-none"
              required
            />
          </div>
          <input
            type="text"
            placeholder="Subject *"
            className="px-5 py-4 rounded-lg bg-gray-100 w-full outline-none"
            required
          />
          <textarea
            placeholder="Message"
            rows={5}
            className="px-5 py-4 rounded-lg bg-gray-100 w-full outline-none resize-none"
          />
          <div className="flex justify-center">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-500 rounded-md text-white font-semibold shadow hover:bg-blue-600 transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    </div>
  )
}

export default Contact