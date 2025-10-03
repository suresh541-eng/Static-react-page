import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiTarget } from "react-icons/fi";
import { FiImage } from "react-icons/fi";
import { FiLayers } from "react-icons/fi";
import { FaShoppingCart } from 'react-icons/fa';
import { AiTwotoneSetting } from 'react-icons/ai';
import { HiOutlineDesktopComputer } from 'react-icons/hi';
import  { useState, useEffect } from "react";
import { FaMapLocationDot } from 'react-icons/fa6';
import { BiMessageAltDetail } from 'react-icons/bi';
import { BsMailbox2Flag } from 'react-icons/bs';

const Services = () => {

    const progressData = [
  { label: "UX Design", percent: 81, color: "bg-cyan-400" },
  { label: "Marketing", percent: 72, color: "bg-orange-300" },
  { label: "Web Design", percent: 81, color: "bg-purple-400" },
  { label: "Development", percent: 81, color: "bg-pink-400" }
];



function AnimatedCounter({ target, duration }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const incrementTime = 20; 
    const steps = Math.ceil(duration / incrementTime);
    const increment = target / steps;

    const interval = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.ceil(start));
      }
    }, incrementTime);

    return () => clearInterval(interval);
  }, [target, duration]);

  return <span>{count}</span>;
}
 const stats = [
    { number: 20, label: "Years Experience" },
    { number: 15, label: "Active Projects" },
    { number: 130, label: "Projects Done" },
    { number: 200, label: "Satisfied Clients" },
  ];


  return (
    <div>

         <div
      className="relative w-full h-44 md:h-100 flex items-center justify-center"
      style={{
        backgroundImage: "url('s1.png')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
     
      <div className="absolute inset-0 bg-opacity-50 bg-blue-400/30  rounded-lg"></div>

     
      <div className="relative z-10 w-full px-4 flex flex-col items-center text-center">
        <h1 className="text-white text-2xl md:text-4xl font-bold mb-3">
         We work with bold brands that we believe in
        </h1>
        
        <nav className="flex items-center justify-center gap-2 text-white font-medium text-lg">
         <NavLink to='/'>
           <span>Home</span>
         </NavLink>
          <span className="mx-1">&gt;</span>
          <span className="text-blue-200">Services</span>
        </nav>
      </div>
    </div>
        

        <section className="bg-gray-50 py-16 px-6 md:px-16">
              <div className="max-w-6xl mx-auto text-center mb-12">
               
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Services that create identities, build brands, and get results
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto">
                We produce beautifully crafted creative solutions that transcend business goals. We provide the exceptional service we’d want to experience ourselves!
                </p>
              </div>
        
             
              <div className="grid gap-8 md:grid-cols-3">
                
                <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg hover:border transition">
                  <FiTarget className="text-blue-600 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Branding</h3>
                  <p className="text-gray-500 mb-4">
                    First impressions count! Make sure your brand works for you. We
                    offer digital marketing.
                  </p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Learn More
                  </a>
                </div>
        
                
                <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg hover:border transition">
                  <FiImage className="text-blue-600 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">UX Design</h3>
                  <p className="text-gray-500 mb-4">
                    First impressions count! Make sure your brand works for you. We
                    offer digital marketing.
                  </p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Learn More
                  </a>
                </div>
        
                
                <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg hover:border transition">
                  <FiLayers className="text-blue-600 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Strategy</h3>
                  <p className="text-gray-500 mb-4">
                    First impressions count! Make sure your brand works for you. We
                    offer digital marketing.
                  </p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Learn More
                  </a>
                </div>
              </div>
               <div className="grid gap-8 md:grid-cols-3 pt-10">
                
                <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg hover:border transition ">
                  <FaShoppingCart className="text-blue-600 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Ecommerce</h3>
                  <p className="text-gray-500 mb-4">
                    Our web design services can help rediscover your business’ image in the internet marketplace.
                  </p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Learn More
                  </a>
                </div>
        
                
                <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg hover:border transition">
                  <AiTwotoneSetting className="text-blue-600 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Development</h3>
                  <p className="text-gray-500 mb-4">
                    Our web design services can help rediscover your business’ image in the internet marketplace.
                  </p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Learn More
                  </a>
                </div>
        
                
                <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg hover:border transition">
                  <HiOutlineDesktopComputer className="text-blue-600 text-5xl mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">Marketing</h3>
                  <p className="text-gray-500 mb-4">
                   Our web design services can help rediscover your business’ image in the internet marketplace.
                  </p>
                  <a href="#" className="text-blue-600 font-medium hover:underline">
                    Learn More
                  </a>
                </div>
              </div>
            </section>


     <div className="max-w-7xl mx-auto px-4 py-14 flex flex-col md:flex-row gap-8 items-center md:items-start">
      
      <div className="md:w-1/2">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-1 w-12 bg-blue-400 rounded"></div>
          <span className="text-gray-400 text-lg">Brand-first creative services</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
          Bringing unique and engaging experiences to your brand
        </h2>
        <div className="space-y-8">
          {progressData.map((item, idx) => (
            <div key={idx}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-base text-gray-700">{item.label}</span>
                <span className="font-semibold text-gray-400">{item.percent}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-gray-200 relative">
                <div className={`h-2 rounded-full ${item.color}`} style={{ width: `${item.percent}%` }}></div>
                <div
                  className={`absolute top-1/2 transform -translate-y-1/2`}
                  style={{ left: `calc(${item.percent}% - 16px)` }}
                >
                  <div className={`w-7 h-7 rounded-full border-4 border-gray-200 ${item.color} bg-white`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
     
      <div className="md:w-1/2 flex flex-col items-center md:items-end relative">
        <div className="relative w-[340px] h-[270px] md:w-[500px] md:h-[400px]">
        
          <img
            src="s2.png"
            alt="Table"
            className="w-full h-full object-cover rounded-2xl shadow-2xl"
          />
       
        
        </div>
      </div>
    </div>


  


     <div className="max-w-7xl mx-auto py-10 px-4 flex flex-col md:flex-row items-center md:items-start gap-14">
    
      <div className="md:w-1/2 flex flex-col items-center relative">
        <div className="relative w-[320px] h-[260px] md:w-[490px] md:h-[400px]">
         
          <img
            src="s4.png"
            alt="Whiteboard"
            className="w-full h-full object-cover rounded-xl shadow-2xl"
          />
         
         
        </div>
      </div>
      
      <div className="md:w-1/2 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-1 w-12 bg-blue-400 rounded"></div>
          <span className="text-gray-400 text-lg">
            Every day brings new challenges
          </span>
        </div>
        <h2 className="text-2xl md:text-4xl font-bold mb-5 text-gray-900">
          Creative agency focused on vision, product and people
        </h2>
        <p className="text-gray-500 mb-7 text-base md:text-lg">
          We’re boldly individual, always original and refreshingly easy-going. Our vision, passion and ideas are matched with focus, expertise and flair.
        </p>
        <button className="px-8 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition w-fit shadow">
          About Us
        </button>
      </div>
    </div>

     <div className="bg-gray-50 py-16 px-3">
      <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12 text-gray-900 leading-snug max-w-4xl mx-auto">
        We help our clients solve business problems, increase visibility, and achieve unexpected results
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-5xl mx-auto">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center text-center">
            <div className="text-blue-500 text-5xl font-bold mb-2">
              <AnimatedCounter target={stat.number} duration={1500} />
            </div>
            <div className="text-gray-700 text-lg">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>

      <div className="min-h-screen w-full bg-gray-50 flex flex-col md:flex-row items-center justify-center " 
       style={{
          backgroundImage: "url('s3.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
   
      <div
        className="relative w-full md:w-1/2 min-h-[450px] flex items-center justify-center px-5 py-10 "
       
      >
        <div className="absolute inset-0  bg-opacity-50 "></div>
        
        <div className="relative z-10 text-white w-full max-w-md">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-1 w-12 bg-blue-400 rounded"></div>
            <span className="text-lg">Innovative & cutting-edge technology</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            We use latest technologies that are proven and practical
          </h2>
          
          <div className="flex items-start gap-4 mb-6">
            <span className="text-3xl"><FaMapLocationDot/></span>
            <div>
              <div className="font-semibold mb-1">Our Locations</div>
              <div className="text-gray-300 text-base">
                110 W 34th St, NYC. / 67 Madison Avenue.
              </div>
            </div>
          </div>
          <hr className="border-gray-300/30 my-2" />
          
          <div className="flex items-start gap-4 mb-6">
            <span className="text-3xl"><BiMessageAltDetail/></span>
            <div>
              <div className="font-semibold mb-1">Give Us A Call</div>
              <div className="text-gray-300 text-base">
                (+1) 012-345-6789 / (+1) 012-345-6789
              </div>
            </div>
          </div>
          <hr className="border-gray-300/30 my-2" />
         
          <div className="flex items-start gap-4 mb-6">
            <span className="text-3xl"><BsMailbox2Flag/></span>
            <div>
              <div className="font-semibold mb-1">Help Desk</div>
              <div className="text-gray-300 text-base">
                demo@yourmail.com, demo@yourmail.com
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 min-h-[450px] flex items-center justify-center px-4 py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg">
          <h3 className="text-2xl md:text-3xl font-semibold text-center mb-2">Let's talk about your project</h3>
          <p className="text-center mb-8 text-gray-400">
            We have made it easy for clients to reach us and get their solutions weaved
          </p>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name *"
              className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring focus:ring-blue-300 transition"
              required
            />
            <input
              type="email"
              placeholder="Email *"
              className="px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring focus:ring-blue-300 transition"
              required
            />
            <textarea
              placeholder="Message"
              className="px-4 py-3 h-32 rounded-lg border border-gray-200 focus:outline-none focus:ring focus:ring-blue-300 transition resize-none"
            />
            <button className="mt-4 px-8 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition w-full">
              Get a free consultation
            </button>
          </form>
        </div>
      </div>
    </div>














    </div>
  )
}

export default Services