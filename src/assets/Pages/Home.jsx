import React from 'react'
import Slider from "react-slick";
import { FiTarget } from "react-icons/fi";
import { FiImage } from "react-icons/fi";
import { FiLayers } from "react-icons/fi";
import { FaMapLocationDot } from 'react-icons/fa6';
import { MdMessage } from 'react-icons/md';
import { BsMailbox2Flag } from 'react-icons/bs';

const Home = () => {
     const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  const slides = [
    {
      id: 1,
      image: "c1.png",
      title: "Designing awesome brands & experiences",
      desc: "We are an agency located in New York. We think strategy, craft design, develop digital and create motion.",
    },
    {
      id: 2,
      image: "c2.png",
      title: "Creative Digital Agency",
      desc: "Helping you build strong brands and meaningful experiences.",
    },
    {
      id: 3,
      image: "c3.png",
      title: "Grow Your Business With Us",
      desc: "We focus on innovation, creativity, and user-centered solutions.",
    },
  ];

  const portfolios = [
  { image: "c7.png", title: "Selected works.", category: "App" },
  { image: "c6.png", title: "Dashboards UI Kit open...", category: "Development" },
  { image: "c8.png", title: "Project You X Ventures", category: "Marketing" },
  { image: "c9.png", title: "Launching New", category: "UX Design" },
  { image: "c10.png", title: "Branding and Photograp", category: "Software" },
  { image: "c11.png", title: "WHATEVER IT TAKES", category: "Other" }
];

const stats = [
    { label: "UX Design", percent: 81, color: "bg-cyan-500" },
    { label: "Marketing", percent: 72, color: "bg-orange-500" },
    { label: "Web Design", percent: 81, color: "bg-pink-500" },
    { label: "Development", percent: 81, color: "bg-red-500" },
  ];

  const blogPosts = [
  {
    image: "c12.png",
    date: "10 Oct 2020",
    views: 70,
    title: "How your sales can work together in account-based marketing",
    link: "#"
  },
  {
    image: "c13.png",
    date: "10 Oct 2020",
    views: 70,
    title: "The six things marketers need to understand about DTC marketing",
    link: "#"
  },
  {
    image: "c14.png",
    date: "10 Oct 2020",
    views: 70,
    title: "Eleven top tips for developing agile marketing",
    link: "#"
  }
];

  return (
    <div>
        <hr />
    <div className="relative">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div key={slide.id}>
            <div
              className="relative h-screen bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
             
              <div className="absolute inset-0 bg-black/50"></div>

              
              <div className="relative z-10 flex flex-col justify-center items-start h-full px-10 md:px-20 text-white">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  {slide.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-gray-200">
                  {slide.desc}
                </p>
                <button className="mt-8 bg-cyan-500 text-white px-6 py-3 rounded shadow hover:bg-cyan-600 transition">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>

<section className="py-16 px-6 md:px-16 bg-white">
  <div className="text-center md:text-left mb-12 ">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
      We are a full-service creative agency
    </h2>
    <p className="text-gray-500 mb-6  mx-auto md:mx-0 text-center">
      Our team of designers, developers and creatives are perfectionists
      who love what they do and love helping brands grow.
    </p>
  </div>

  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
   
    <div className="flex justify-center relative">
      <div className="relative w-full max-w-sm md:max-w-md">
        <img
          src="c4.png"
          alt="Team meeting"
          className="w-full h-56 md:h-72 object-cover rounded-lg shadow-lg transform transition-transform duration-500 hover:-translate-y-4 hover:scale-105"
        />

        <img
          src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg"
          alt="Team work"
          className="w-full h-56 md:h-72 object-cover rounded-lg shadow-lg absolute top-10 left-10 hidden md:block transform transition-transform duration-500 hover:-translate-y-6 hover:scale-105"
        />
      </div>
    </div>

   
    <div className="text-center  md:text-left">
      <h4 className="text-blue-600 font-medium mb-2">
        Every day brings new challenges
      </h4>
      <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
        Creative agency focused on vision, product and people
      </h3>
      <p className="text-gray-500 mb-6">
        We’re boldly individual, always original and refreshingly
        easy-going. Our vision, passion and ideas are matched with focus,
        expertise and flair.
      </p>

      <button className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
        About Us
      </button>
    </div>
  </div>
</section>



 <section className="bg-gray-50 py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center mb-12">
       
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          We create a unique action plan for brands
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Get your company heading in the right direction with our digital
          marketing strategist
        </p>
      </div>

     
      <div className="grid gap-8 md:grid-cols-3">
        
        <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition hover:border">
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

        
        <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition hover:border">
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

        
        <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition hover:border">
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
    </section>


  <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 flex flex-col lg:flex-row items-center gap-12">

        
        <div className="relative w-full lg:w-1/2 flex flex-col items-center">
         
          <img
            src="c5.png"
            alt="Team working together"
            className="w-full max-w-md rounded-lg shadow-lg mb-6 transform transition-transform duration-500 hover:-translate-y-4 hover:scale-105"
          />
        
        
        </div>

       
        <div className="w-full lg:w-1/2 space-y-8">
         
          <div className="flex items-center gap-2">
            <div className="w-12 h-0.5 bg-blue-500"></div>
            <span className="text-gray-500 text-sm">Your success is our success</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Web design, marketing & SEO solutions that get results
          </h2>

         
          <div className="space-y-6 transform transition-transform duration-500 hover:-translate-y-4 hover:scale-105">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="text-gray-700 min-w-28">{stat.label}</span>
                <div className="flex-1 bg-gray-300 rounded-full h-2 relative">
                  <div
                    className={`h-2 rounded-full ${stat.color} transition-all duration-500`}
                    style={{ width: `${stat.percent}%` }}
                  ></div>
                  <div
                    className={`absolute top-1/2 right-0 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 ${stat.color} bg-white`}
                  ></div>
                </div>
                <span className="text-gray-600 font-medium">{stat.percent}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>




         <div className="max-w-6xl mx-auto px-4 py-10">
    <h1 className="text-3xl font-bold mb-6 border-b-2 w-fit">Selected works.</h1>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {portfolios.map((item, idx) => (
        <div key={idx} className="relative group">
          <img src={item.image} alt={item.title} className="w-full h-64 object-cover rounded-md shadow hover:opacity-80 transition" />
          {item.title && (
            <div className="absolute inset-0  bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition  ">
              <span className="text-white font-semibold text-lg px-4 ">{item.title}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>



    <div className="max-w-7xl mx-auto py-14 px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-3">
        We are a full-service creative agency
      </h1>
      <p className="text-center text-gray-500 text-lg mb-10">
        Our team of designers, developers and creatives are perfectionists who love what they do and love
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {blogPosts.map((post, idx) => (
          <div key={idx} className="flex flex-col">
            <img src={post.image} alt={post.title} className="rounded-xl h-60 w-full object-cover mb-6 shadow transform transition-transform duration-500 hover:-translate-y-4 hover:scale-105" />
            <div className="flex items-center gap-6 text-gray-500 text-sm mb-2">
              <span>
                <svg className="inline w-4 h-4 mr-1" fill="none" stroke="currentColor"><path d="M8 7V3h8v4" /></svg>
                {post.date}
              </span>
              <span>
                <svg className="inline w-4 h-4 mr-1" fill="none" stroke="currentColor"><circle cx="10" cy="10" r="4" /></svg>
                {post.views} views
              </span>
            </div>
            <h2 className="text-xl font-bold mb-2">{post.title}</h2>
            <a href={post.link} className="text-sky-500 hover:underline mb-2">Read More</a>
          </div>
        ))}
      </div>
    </div>




  <div
      className="w-full min-h-[350px] flex items-center justify-center px-2"
      style={{
        backgroundImage: "url('news.png')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="w-full max-w-2xl text-center py-14  bg-opacity-50 rounded-xl mx-2">
        <h2 className="text-3xl sm:text-4xl text-white font-bold mb-4">
          Let’s find out how to work together
        </h2>
        <p className="text-white text-base sm:text-lg mb-8">
          Ready to start your project? The contact information collected through this form will only be used to send a response to your inquiry.
        </p>
        <form className="flex flex-col sm:flex-row items-center justify-center gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-2/3 px-4 py-3 rounded-l-lg outline-none text-gray-700 bg-indigo-200 "
            required
          />
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 rounded-r-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>


     
<section className="bg-gray-50 py-16 px-6 md:px-16">
      <div className="max-w-6xl mx-auto text-center mb-12">
       
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          We create a unique action plan for brands
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Get your company heading in the right direction with our digital
          marketing strategist
        </p>
      </div>

     
      <div className="grid gap-8 md:grid-cols-3">
        
        <div className="bg-white p-8 rounded-lg shadow hover:shadow-lg transition hover:border">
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









    </div>
  )
}

export default Home