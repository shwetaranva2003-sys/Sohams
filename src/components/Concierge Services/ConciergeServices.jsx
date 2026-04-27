import React, { useState } from 'react';
import { FaWhatsapp } from "react-icons/fa";
import { IoMdCall } from "react-icons/io";
import Menubar from '../Menubar/Menubar';
import Footer from '../Footer/Footer';

const ConciergeServices = () => {
  const services = [
    {
      title: "Pickup & Drop",
      description: "Whether you are arriving at the airport, train station, or another location within the city, our professional and courteous drivers ensure a smooth and stress-free journey."
    },
    {
      title: "Car Rental/ Self Drive",
      description: "If you know Goa you should know that's the first thing you do here - Rent a Vehicle. Do not worry though, We will make it hassle free for you."
    },
    {
      title: "Yachts",
      description: "Elevate your coastal experience with our exclusive yacht services, designed to provide an unforgettable maritime adventure. These elegant yachts looking all over Goa are available for private charters, allowing you to explore the pristine waters at your leisure."
    },
    {
      title: "Event & Decor",
      description: "Against the backdrop of Goa's stunning landscapes - Our versatile venues, including picturesque beachfront locations and sophisticated indoor spaces, provide the perfect setting tailored for you."
    },
    {
      title: "Shisha Service",
      description: "Don't hold back for a luxurious and culturally rich experience, perfect for social settings. With a wide variety of Shisha flavours, ranging from traditional fruit blends to modern and exotic mixes. Professional Shisha providers ensure the use of high-quality tobacco, premium coals, and aesthetically pleasing, well-maintained hookah pipes."
    }
  ];

  const [isOpen, setIsOpen] = useState(false);

  const handleBackdropClick = (e) => {
    if (e.target.id === "modal-backdrop") setIsOpen(false);
  };

  const message = `Hello, Soham Villas Team!

  I’m excited to inquire about a stay with you! Here are the details I’d like to share:

  - Check-in Date:
  - Check-out Date:
  - Number of Guests:
  - Approx. Budget:
  - Preferred Property:
  - Special Requests:

  I can’t wait to hear from you and plan a memorable experience together!

  Thank you so much! 😊`;

  return (
    <div className="w-full bg-[#FAFAFA]">
      <Menubar />
      
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-stretch border-b border-gray-300">
        
        {/* Left Content */}
        <div className="w-full lg:w-[41%] flex flex-col justify-center items-start lg:mt-10 mt-5 p-6 lg:p-20 lg:pr-16  border-b-0 border-r border-gray-300">
          <span className="bg-[#E5DDCA] text-[#000000] px-4 py-1 rounded-full text-base oswald tracking-widest uppercase mb-6">
            Concierge Services
          </span>

          <h1 className="text-lg md:text-xl xl:text-2xl montserrat text-[#333333] leading-tight mb-8">
            What Goa brought to us, <br />
            <span className="text-[#888888]">We bring it to you.</span>
          </h1>

          <a href="#services">
          <button
            className=" relative inline-flex items-center justify-center w-[150px] h-[30px]
            border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
            tracking-[1px] bg-[#333333] text-white z-10
            transition-colors duration-500 ease-in-out
            before:absolute before:inset-0
            before:bg-white before:rounded-full before:scale-x-0 before:origin-left
            before:transition-transform before:duration-500 before:ease-in-out before:-z-10
            hover:text-[#333333] hover:before:scale-x-100" >
            LET'S EXPLORE
          </button>
          </a>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-[59%] flex items-center justify-center lg:p-10">
          <div className="relative overflow-hidden rounded-[40px] w-full max-w-[90%]">
            <img 
              src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d7f2ec44-19cf-439b-17ba-761f644fce00/public" 
              alt="Luxury Villa in Goa" 
              className="w-full min-[2560px]:h-[600px] xl:h-[350px] lg:h-[300px] md:h-[300px] h-[200px] object-cover"
            />
          </div>
        </div>
      </div>

      {/* Services Section */}
      
      <div 
        id="services"
        className="min-[2560px]:max-w-[70vw] max-w-6xl mx-auto px-6 py-16 lg:py-20">
       
        <div className="text-center mb-16">
          <h2 className="title text-3xl lg:text-4xl uppercase tracking-widest text-[#877D6F] mb-6 font-light">
            Concierge Services
          </h2>

          <p className="montserrat mx-auto leading-relaxed text-base xl:text-xl lg:text-lg md:text-md">
            Promising a seamless blend of luxury, with your convenience our priority, we ensure a cherry on top Goa Experience. 
            Our services are personalised with expertise, discretion and with assistance on the tip of our toes.
          </p>
        </div>

        <div>
          {services.map((service, index) => (
            <div 
              key={index} 
              className="montserrat flex flex-col lg:flex-row border-b border-gray-500 py-10 items-start"
            >
              <div className="w-full lg:w-1/3 mb-4 lg:mb-0">
                <h3 className="text-base xl:text-xl lg:text-lg md:text-md  font-light lg:pr-10">
                  {service.title}
                </h3>
              </div>

              <div className="w-full lg:w-2/3">
                <p className=" leading-relaxed text-base xl:text-xl lg:text-lg md:text-md">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="flex justify-center mt-12">
          <button
            className=" relative inline-flex items-center justify-center w-[120px] h-[32px]
            border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
            tracking-[1px] bg-[#333333] text-white z-10
            transition-colors duration-500 ease-in-out
            before:absolute before:inset-0
            before:bg-white before:rounded-full before:scale-x-0 before:origin-left
            before:transition-transform before:duration-500 before:ease-in-out before:-z-10
            hover:text-[#333333] hover:before:scale-x-100" >
            Contact
          </button>
        </div> */}
        <div className="flex justify-center mt-12">
        <button
          onClick={() => setIsOpen(true)}
          className="relative inline-flex items-center justify-center w-[120px] h-[32px]
          border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
          tracking-[1px] bg-[#333333] text-white z-10
          transition-colors duration-500 ease-in-out
          before:absolute before:inset-0
          before:bg-white before:rounded-full before:scale-x-0 before:origin-left
          before:transition-transform before:duration-500 before:ease-in-out before:-z-10
          hover:text-[#333333] hover:before:scale-x-100"
        >
          Contact
        </button>

        {/* --- POPUP --- */}
        {isOpen && (
          <div 
            id="modal-backdrop"
            onClick={handleBackdropClick}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
          >
            <div className="relative w-[90%] max-w-[370px] bg-white rounded-xl shadow-2xl p-4 text-center animate-in fade-in zoom-in duration-300">
              
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-0 right-2 text-black text-xl"
              >
                ×
              </button>

              <h2 className="title text-3xl tracking-widest text-[#877D6F] mb-8 uppercase flex items-center justify-start">
                Contact Us
              </h2>

              <a
                href={`https://wa.me/918866262368?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noreferrer">
              <div className=" flex items-center justify-between px-2">
                <span className="montserrat text-lg hover:underline">You can contact us on</span>
                <div className="transition-transform hover:scale-110">
                  <FaWhatsapp className="w-10 h-10 text-green-500" />
                </div>
              </div>
              </a>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-gray-300"></div>
                <span className="flex-shrink mx-4 text-black border border-black rounded-full w-10 h-10 flex items-center justify-center text-sm">
                  OR
                </span>
                <div className="flex-grow border-t border-gray-300"></div>
              </div>

              <a href="tel:+918866262368">
              <div className="flex items-center justify-between mb-10 px-2">
                <span className="montserrat text-lg hover:underline">You can contact us on</span>
                <div className="transition-transform hover:scale-110">
                  <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center">
                    <IoMdCall size={25}/>
                  </div>
                </div>
              </div>
              </a>

              {/* Done Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="relative inline-flex items-center justify-center  w-[100px] h-[40px]
                border border-[#333333] rounded-full overflow-hidden cursor-pointer bg-transparent  text-[#333333]
                uppercase tracking-[2px] z-10
                transition-colors duration-500 ease-in-out
                before:absolute before:inset-0 before:bg-[#333333] before:rounded-full] before:scale-x-0 before:origin-left
                before:transition-transform before:duration-500 before:ease-in-out
                before:-z-10 hover:text-white hover:before:scale-x-100">
                DONE
              </button>
            </div>
          </div>
        )}
      </div>
      </div>

          {/*  */}
            <div className="flex flex-col lg:flex-row items-stretch border-t border-gray-300 bg-[#FAFAFA]">
                
                <div className="w-full lg:w-[55%] flex items-center justify-center p-6 lg:p-20">
                <div className="relative overflow-hidden rounded-[40px] w-full">
                    <img 
                    src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/6e0b5c27-50c8-4487-bb59-350de8618d00/public" 
                    alt="Luxury Yacht" 
                    className="w-full xl:h-auto lg:h-[70vh] md:h-[50vh] h-auto object-cover shadow-sm"
                    />
                </div>
                </div>

                <div className="w-full lg:w-[50%]  flex flex-col justify-center items-start p-6 lg:p-20 lg:pl-0">
                <div className="space-y-6 min-[2560px]:space-y-20 montserrat">
                    
                    {/* Item 1 */}
                    <div>
                    <h3 className="text-lg lg:text-xl font-medium mb-1">1. Curated Experiences</h3>
                    <p className=" leading-relaxed text-sm lg:text-base">
                        With Soham, every moment matters. You vision it and we bring that to life. 
                        That's why we craft experiences that are uniquely yours.
                    </p>
                    </div>

                    {/* Item 2 */}
                    <div>
                    <h3 className="text-lg lg:text-xl font-medium mb-1">2. Insider Recommendations</h3>
                    <p className=" leading-relaxed text-sm lg:text-base">
                        No more running around places trying to find that right ambience that fits 
                        you when you can simply reach out to our Soham helpers who will guide 
                        you to make the right decision.
                    </p>
                    </div>

                    {/* Item 3 */}
                    <div>
                    <h3 className="text-lg lg:text-xl font-medium mb-1 ">3. Exclusive Partner Connections</h3>
                    <p className=" leading-relaxed text-sm lg:text-base">
                        Enhance your villa stay with exclusive partner connections that bring the 
                        finest local experiences directly to you. Soham's carefully selected 
                        partnerships with top-tier service providers ensure that you enjoy 
                        unparalleled luxury and convenience.
                    </p>
                    </div>

                </div>
                </div>
            </div>

          <Footer />
    </div>
  );
};

export default ConciergeServices;
