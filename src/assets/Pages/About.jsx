import React from 'react'
import { NavLink } from 'react-router-dom'
import  { useState, useEffect } from "react";
import Slider from "react-slick";

function AnimatedCounter({ target, duration }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    let end = target;
    let totalDuration = duration;
    let incrementTime = 30; 
    let increments = Math.ceil(totalDuration / incrementTime);
    let incrementValue = end / increments;

    const interval = setInterval(() => {
      start += incrementValue;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.ceil(start));
      }
    }, incrementTime);

    return () => clearInterval(interval);
  }, [target, duration]);

  return (
    <span>{count}+</span>
  );
}





const About = () => {



  const testimonials = [
  {
    image: "about7.png",
    text: "I love their flexibility. Even when my request is too complicated to handle, they could still suggest something useful for me.",
    name: "FLORENCE THEMES",
    role: "/ Multimedia Admin"
  },
  {
    image: "about8.png",
    text: "We are completely satisfied with the quality of service that we get. Workers were respectful, efficient, accommodating, cleaned up thoroughly.",
    name: "THOMAS SMITH",
    role: "CEO at Flow"
  },
  {
    image: "about9.png",
    text: "We are completely satisfied with the quality of service that we get. Workers were respectful, efficient, accommodating, cleaned up thoroughly.",
    name: "ELOISE SMITH",
    role: "CEO at Flow"
  }
];

  const [active, setActive] = useState(1); 

 
  const isMobile = window.innerWidth < 768;
  const displayTestimonials = isMobile ? [testimonials[active]] : testimonials;

const icons = [
  "about10.png",
  "about11.png",
  "about12.png",
  "about13.png",
  "about14.png",
  "about15.png",
  "about16.png",
  "about17.png",
];




  return (
    <div>
      {/* banner */}
        <div
      className="relative w-full h-44 md:h-100 flex items-center justify-center"
      style={{
        backgroundImage: "url('abanner.png')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
     
      <div className="absolute inset-0 bg-opacity-50 bg-blue-400/30  rounded-lg"></div>

     
      <div className="relative z-10 w-full px-4 flex flex-col items-center text-center">
        <h1 className="text-white text-2xl md:text-4xl font-bold mb-3">
          We are an agency located in ...
        </h1>
        
        <nav className="flex items-center justify-center gap-2 text-white font-medium text-lg">
         <NavLink to='/'>
           <span>Home</span>
         </NavLink>
          <span className="mx-1">&gt;</span>
          <span className="text-blue-200">About Us</span>
        </nav>
      </div>
    </div>

     <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center md:items-start gap-10">
     
      <div className="md:w-1/2">
        <div className="mb-2 flex items-center gap-2">
          <div className="h-1 w-12 bg-blue-400 rounded"></div>
          <p className="text-gray-400 text-lg">Web design and digital marketing</p>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
          We think strategy, UX design, and web development
        </h2>
        <div className="flex flex-col sm:flex-row gap-10 mb-10">
          <div>
            <div className="text-4xl font-bold text-blue-400 mb-2">
              <AnimatedCounter target={110} duration={2000} />
            </div>
            <div className="font-semibold mb-1">Happy Clients</div>
            <div className="text-gray-500 text-base">
              We help our clients increase profits by increasing their visibility online.
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-400 mb-2">
              <AnimatedCounter target={130} duration={2000} />
            </div>
            <div className="font-semibold mb-1">Completed projects</div>
            <div className="text-gray-500 text-base">
              We help our clients increase profits by increasing their visibility online.
            </div>
          </div>
        </div>
      </div>

     
      <div className="md:w-1/2 flex flex-col items-center md:items-end relative">
        <div className="relative w-[330px] h-[250px] md:w-[480px] md:h-[330px]">
         
          <img
            src="about2.png"
            alt="team"
            className="w-full h-full object-cover rounded-xl shadow-xl transform transition-transform duration-300 hover:-translate-y-3"
          />
          
          <img
            src="about3.png"
            alt="reports"
            className="absolute top-8 left-16 w-48 h-40 md:w-56 md:h-44 object-cover rounded-xl shadow-xl border-4 border-white transform transition-transform duration-300 hover:-translate-x-3"
          />
         
        </div>
      </div>
    </div>



 <div
      className="relative w-full h-72 md:h-[350px] flex items-center justify-center "
      style={{
        backgroundImage: "url('about4.png')",   
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
    
      <div className="absolute inset-0 bg-opacity-50 bg-blue-400/30  rounded-lg"></div>

      <div className="relative z-10 w-full flex flex-col items-center justify-center text-center px-4">
      
        <h2 className="text-white text-2xl md:text-3xl font-bold mb-8">
          A full-service creative agency since 2007
        </h2>
       
        <button className="flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg hover:scale-105 transition-all duration-200 cursor-pointer">
         
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-blue-500">
            <circle cx="20" cy="20" r="20" fill="none" />
            <polygon points="16,13 28,20 16,27" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>

      <div className="max-w-7xl mx-auto px-4 py-14 flex flex-col md:flex-row items-center md:items-start gap-12">
     
      <div className="relative md:w-1/2 flex flex-col items-center">
        <div className="relative w-80 h-72 md:w-[550px] md:h-[350px]">
         
          <img
            src="about5.png"
            alt="Report"
            className="w-full h-full object-cover rounded-xl shadow-2xl transform transition-transform duration-300 hover:-translate-y-3"
          />
         
          <img
            src="about6.png"
            alt="Laptop"
            className="absolute top-10 left-20 w-52 h-40 md:w-60 md:h-48 object-cover rounded-xl shadow-2xl border-8 border-white transform transition-transform duration-300 hover:-translate-x-3"
          />
          
        </div>
      </div>

      <div className="md:w-1/2 flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-3">
          <div className="h-1 w-10 bg-blue-400 rounded"></div>
          <span className="text-gray-400 text-lg">
            Our solutions begin with brand research
          </span>
        </div>
        <h2 className="text-2xl md:text-4xl font-bold mb-6 text-gray-900">
          We’ve worked alongside plenty of brands & startups
        </h2>
        <p className="text-gray-500 mb-6 text-base md:text-lg">
          Our team of designers and developers are perfectionists who love what they do – we thrive off pushing the boundaries of our clients’ expectations and our own capabilities.
        </p>
        <button className="px-8 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-all duration-200 w-fit shadow">
          Get Started
        </button>
      </div>
    </div>

  <div className="bg-gray-50 py-16 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
        What our customers are saying about our services
      </h2>
      <p className="text-center text-lg text-gray-400 mb-12">
        Get your company heading in the right direction with our digital marketing strategist
      </p>
      <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-6xl mx-auto">
        {displayTestimonials.map((item, idx) => (
          <div key={idx}
               className={`bg-white rounded-xl shadow-xl px-6 py-10 flex flex-col items-center text-center transition-all duration-300 w-full md:w-1/3 
               ${active === idx ? "shadow-2xl" : ""}`}>
            <img 
              src={item.image}
              alt={item.name}
              className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
            />
            <p className="text-gray-400 mb-6 text-base">{item.text}</p>
            <span className="text-blue-400 font-semibold">{item.name}</span>
            <div className="text-gray-400 text-sm">{item.role}</div>
          </div>
        ))}
      </div>
   
    </div>
     

      <div className="relative w-full py-20 flex flex-col items-center justify-center bg-white overflow-hidden">
      {/* Animated Icons */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        {/* top left */}
        <div className="absolute top-24 left-32 animate-bounce">
          <img src={icons[0]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
        {/* top center left */}
        <div className="absolute top-10 left-1/3 animate-bounce delay-200">
          <img src={icons[1]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
        {/* top center right */}
        <div className="absolute top-10 right-1/3 animate-bounce delay-500">
          <img src={icons[2]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
        {/* top right */}
        <div className="absolute top-24 right-32 animate-bounce">
          <img src={icons[3]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
        {/* middle left */}
        <div className="absolute top-2/3 left-20 animate-bounce delay-300">
          <img src={icons[4]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
        {/* middle right */}
        <div className="absolute top-2/3 right-20 animate-bounce delay-500">
          <img src={icons[5]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
        {/* bottom left */}
        <div className="absolute bottom-10 left-1/4 animate-bounce delay-700">
          <img src={icons[6]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
        {/* bottom right */}
        <div className="absolute bottom-10 right-1/4 animate-bounce delay-900">
          <img src={icons[7]} alt="icon" className="w-20 h-20 rounded-xl shadow-lg bg-white"/>
        </div>
      </div>
      {/* Center Content */}
      <div className="relative flex flex-col items-center text-center max-w-xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-bold mb-2">
          Let's talk about your project and see how we can work together
        </h2>
        <p className="text-gray-400 text-base mb-8">
          Our team of designers, developers and creatives are perfectionists who love what they do and love where they work
        </p>
        <button className="px-8 py-3 rounded-lg bg-blue-500 text-white font-semibold hover:bg-blue-600 transition shadow">
          Contact Us
        </button>
      </div>
    </div>
















    </div>
  )
}

export default About