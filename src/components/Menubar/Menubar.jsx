import React, { useState } from 'react';

const Menubar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <>
      {/* --- Main Navigation Bar --- */}
      <nav className="sticky top-0 z-[60] flex items-center bg-[#FAFAFA] justify-between px-6 py-4 backdrop-blur-sm border-b border-gray-300">
        
        <div className="hidden lg:flex flex-1 justify-start">
        {/* <button className=" px-4 py-2 border border-[#8C867A] rounded-lg text-base tracking-widest  hover:text-white hover:bg-[#8C867A] transition-colors uppercase text-black montserrat">
          Reserve Your Villa
        </button> */}
        <a href="/villa">
        <button
          className="relative inline-flex items-center justify-center  px-4 py-2
          border border-[#8C867A] rounded-lg overflow-hidden uppercase tracking-widest text-base text-black montserrat  z-10
          transition-colors duration-500 ease-in-out before:absolute before:inset-0 before:bg-[#8C867A] before:rounded-lg before:scale-x-0 
          before:origin-left  before:transition-transform before:duration-500 before:ease-in-out before:-z-10
          hover:text-white hover:before:scale-x-100">
          Reserve Your Villa
        </button>
        </a>

      </div>

      <div className="flex-1 flex justify-start lg:justify-center">
        <a href="/">
        <img 
          src="./assets/Soham.webp" 
          alt="SOHAM Logo" 
          className="h-8 md:h-10 lg:h-12 w-auto object-contain"
        />
        </a>
      </div>

        <div className="flex-1 flex justify-end">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col gap-y-2 p-2 focus:outline-none group z-[70]"
          >
            <span className={`block w-6 h-[2px] bg-black transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-[5px]' : ''}`}></span>
            <span className={`block w-6 h-[2px] bg-black transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-[5px]' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* --- Full Screen Overlay --- */}
      <div
        className={`fixed inset-0 z-[55] bg-[#FAFAFA] bg-transparent bg-gradient-to-l from-[#FAFAFA] via-[#FAFAFA]/80 to-[#FAFAFA]/40
        transform transition-transform duration-700 ease-in-out overflow-y-auto
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >

        <div className="flex flex-col items-end min-h-full pr-10 lg:pr-16 pt-32 pb-20 montserrat">
          <ul className="flex flex-col items-end w-full max-w-[280px]">

            <li className={`w-full py-3 border-b border-gray-200 lg:hidden transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/villa">
              <button
                className="w-auto relative inline-flex items-center justify-center px-3 py-2 ml-20
                border border-[#8C867A] rounded-md overflow-hidden uppercase tracking-widest 
                text-sm text-black montserrat z-10
                transition-colors duration-500 ease-in-out
                before:absolute before:inset-0 before:bg-[#8C867A] before:rounded-md before:scale-x-0 
                before:origin-left before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                hover:text-white hover:before:scale-x-100"
              >
                Reserve&nbsp;Your&nbsp;Villa
              </button>
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Home
              </a>
            </li>

            <li
              className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${
                isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
              }`}
            >
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full flex items-center justify-end gap-2 text-xl tracking-wide text-black hover:text-[#8C867A] transition-colors"
              >
                Properties

                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isDropdownOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <ul
                className={`overflow-hidden transition-all duration-500 ${
                  isDropdownOpen ? 'max-h-40 opacity-100 mt-3' : 'max-h-0 opacity-0'
                }`}
              >
                <li className="py-2 text-right text-[#8C867A] hover:underline text-lg cursor-pointer">
                  <a href="/villa">
                  Villa
                  </a>
                </li>
                <li className="py-2 text-right text-[#8C867A] hover:underline text-lg cursor-pointer">
                  <a href="/Apartments">
                  Apartments
                  </a>
                </li>
              </ul>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/VillaInBaga" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Luxury Villas in Baga
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Luxury Villas in Parra
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/ConciergeServices" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Concierge Services
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Property Management
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Experiences
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Our Story
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                FAQs
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Blogs
              </a>
            </li>

            <li className={`w-full py-4 border-b border-gray-200 transition-all duration-1000 ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
              <a href="/" className="block text-right text-xl  tracking-wide text-black hover:text-[#8C867A] transition-colors">
                Contact us
              </a>
            </li>

          </ul>
        </div>
      </div>
    </>
  );
};

export default Menubar;
