import React from 'react'
import { NavLink } from 'react-router-dom'
import  { useState } from "react";
import Marquee from "react-fast-marquee";
import { RiArrowDropDownLine } from 'react-icons/ri';

const Work = () => {

    const projects = [
  {
    image: "w2.png",
    title: "HasThemes Development: An outstanding payment app",
    desc: "Quickly analyzing the digital business landscape, we create effective action plans and design optimal strategies."
  },
  {
    image: "w3.png",
    title: "Dashboards UI Kit open-source set of ready-to-use templates",
    desc: "Quickly analyzing the digital business landscape, we create effective action plans and design optimal strategies."
  },
  {
    image: "w4.png",
    title: "Project You X Ventures Studio. Toronto, Canada",
    desc: "Quickly analyzing the digital business landscape, we create effective action plans and design optimal strategies."
  },
    {
    image: "w5.png",
    title: "Launching a new campaign this month, Nike by you",
    desc: "Quickly analyzing the digital business landscape, we create effective action plans and design optimal strategies."
  },
   {
    image: "w6.png",
    title: "Branding and photography. Mother Nature: Summer",
    desc: "Quickly analyzing the digital business landscape, we create effective action plans and design optimal strategies."
  },
   {
    image: "w7.png",
    title: "Modern and unique design for a furniture application",
    desc: "Quickly analyzing the digital business landscape, we create effective action plans and design optimal strategies."
  }
];

const logos = [
  "w9.png",
  "w10.png",
  "w11.png",
  "w12.png",
  "w13.png",
  "w14.png"
];


  const [hovered, setHovered] = useState(null);


  const faqs = [
  {
    question: "What exactly is branding?",
    answer:
      "Branding is more than a logo and a clever tagline. Your brand tells the story of your company. It’s your message and your values. When that happens, remarkable things occur."
  },
  {
    question: "What’s the branding process like?",
    answer: "Our process covers research, strategy, identity development, implementation, and brand management steps for a cohesive, memorable brand."
  },
  {
    question: "What type of creative services do you offer?",
    answer: "Branding, web design, digital marketing, content creation, UI/UX, and consulting services tailored to your business needs."
  }
];
 const [open, setOpen] = useState(0);





  return (
    <div>

   <div
      className="relative w-full h-44 md:h-100 flex items-center justify-center"
      style={{
        backgroundImage: "url('w1.png')", 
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
          <span className="text-blue-200">Work</span>
        </nav>
      </div>
    </div>
        

  <div className="max-w-7xl mx-auto px-4 py-14">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-6 leading-snug">
        Crafting effective digital marketing, web development,<br />
        video content and communication design
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {projects.map((item, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white shadow-xl overflow-hidden flex flex-col "
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-64 w-full object-cover transform transition-transform duration-500 hover:-translate-y-4 hover:scale-105 "
            />
            <div className="p-7 flex flex-col justify-between flex-1">
              <h3 className="text-lg md:text-xl font-semibold mb-3 text-gray-900">{item.title}</h3>
              <p className="text-gray-500 text-base">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div
      className="w-full min-h-[300px] flex items-center justify-center relative py-16 px-4 "
      style={{
        backgroundImage: "url('w8.png')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
     >
      
      <div className="absolute inset-0  bg-opacity-60 bg-blue-400/30"></div>

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-2xl mx-auto">
        <h2 className="text-white text-2xl md:text-4xl font-bold mb-3">
          Let’s find out how to work together
        </h2>
        <p className="text-white text-base md:text-lg mb-7 font-light">
          Ready to start your project? The contact information collected through this form will only be used to send a response to your inquiry.
        </p>
        <button className="px-9 py-3 bg-blue-500 rounded-md text-white font-semibold shadow hover:bg-blue-600 transition">
          Get Started
        </button>
      </div>
    </div>


     <div className="bg-white py-10">
      <Marquee gradient={false} speed={40} pauseOnHover={true}>
        {logos.map((logo, idx) => (
          <div
            key={idx}
            className={`
              mx-12 transition-all duration-300
              ${hovered === null ? "" 
                : hovered === idx 
                  ? "scale-110 shadow-xl z-10" 
                  : "opacity-40 grayscale"}
            `}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={logo}
              alt="logo"
              className="h-12 w-auto object-contain cursor-pointer"
            />
          </div>
        ))}
      </Marquee>
    </div>


    <div className="max-w-7xl mx-auto px-4 py-14 flex flex-col md:flex-row gap-12 items-start">
    
      <div className="md:w-1/2">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-1 w-12 bg-blue-400 rounded"></div>
          <span className="text-gray-400 text-lg">Frequently asked questions</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
          You’ve got questions and <br/> we’ve got answers
        </h2>
        
        <div className="space-y-5">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg">
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full flex items-center justify-between px-6 py-5 cursor-pointer text-left"
              >
                <span className="font-medium text-lg text-gray-700">{faq.question}</span>
                <span className={`transition-transform ${open === idx ? "rotate-180" : ""} text-2xl text-gray-400`}>
                  <RiArrowDropDownLine/>
                </span>
              </button>
              {open === idx && (
                <div className="px-6 pb-5 text-gray-600 text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
     
      <div className="md:w-1/2 flex flex-col items-center md:items-end relative">
        <div className="relative w-[340px] h-[240px] md:w-[500px] md:h-[380px]">
          <img
            src="w15.png"
            alt="office"
            className="w-full h-full object-cover rounded-xl shadow-2xl transform transition-transform duration-500 hover:-translate-y-4 hover:scale-105"
          />
          
        </div>
      </div>
    </div>




















    </div>
  )
}

export default Work