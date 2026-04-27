import React, { useEffect, useState, useRef } from "react";
import { FaArrowUpLong } from "react-icons/fa6";
import { FaInstagram, FaFacebookSquare, FaWhatsapp } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { GoArrowUpRight  } from "react-icons/go";
import { PiMinusBold } from "react-icons/pi";
import { FaPlus } from "react-icons/fa6";
import { IoMdCall } from "react-icons/io";

const ShortFooter = () => {
  const hrLineRef = useRef(null);
  const [isStopped, setIsStopped] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);


  const [startDate, setStartDate] = useState(new Date( ));
const [endDate, setEndDate] = useState(new Date( ));
const [showCalendar, setShowCalendar] = useState(false);

  useEffect(() => {
    const target = hrLineRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsStopped(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
      }
    );

    if (target) {
      observer.observe(target);
    }

    return () => {
      if (target) {
        observer.unobserve(target);
      }
    };
  }, []);

  // Scroll To Top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const calendarRef = useRef(null);

  // Close calendar on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target)
      ) {
        setShowCalendar(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);


  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);

      if (!mobile) {
        setIsCollapsed(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="relative bg-[#877D6F] text-white pt-20 -mb-20 md:pb-20 pb-32 px-6 md:px-20">
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Left Section */}
          <div>
            <h1 className="title uppercase xl:text-7xl md:text-6xl text-5xl  tracking-widest mb-6">
              Soham
            </h1>

            <p className="xl:text-lg md:text-base text-sm leading-relaxed mb-8 max-w-xs">
              We make the world of luxury, <br className="md:hidden block"/>meet the comfort of home,<br className="md:hidden block"/>
              with our crafted collection <br className="md:hidden block"/>of villas and apartments.
            </p>

            <div className="space-y-4 oswald tracking-widest xl:text-xl md:text-md text-base">
              <div className="flex items-center gap-3">
                <FaInstagram size={20} />
                <a
                  href="https://www.instagram.com/sohamvillas"
                  target="_blank"
                  rel="noreferrer"
                  className="heading_light my-[1%] hover:underline"
                >
                  INSTAGRAM
                </a>
              </div>

              <div className="flex items-center gap-3">
                <FaFacebookSquare size={20} />
                <a
                  href="https://www.facebook.com/sohamvillas"
                  target="_blank"
                  rel="noreferrer"
                  className="heading_light my-[1%] hover:underline"
                >
                  FACEBOOK
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:ml-10 xl:ml-0">
            <h3 className="oswald xl:text-3xl md:text-2xl text-xl tracking-widest mb-8 underline underline-offset-8 inline-block pb-2">
              QUICK LINKS
            </h3>

            <ul className="text-white space-y-2 text-sm">
              <li>
                <a href="/villa" className="hover:underline hover:underline-offset-1 cursor-pointer">
                  VILLAS
                </a>
              </li>

              <li>
                <a href="/apartments" className="hover:underline hover:underline-offset-1 cursor-pointer">
                  APARTMENTS
                </a>
              </li>

              <li>
                <a href="/blogs" className="hover:underline hover:underline-offset-1 cursor-pointer">
                  BLOGS
                </a>
              </li>

              <li>
                <a href="/experiences" className="hover:underline hover:underline-offset-1 cursor-pointer">
                  EXPERIENCES
                </a>
              </li>

              <li>
                <a href="/guest-blogging" className="hover:underline hover:underline-offset-1 cursor-pointer">
                  GUEST BLOGGING
                </a>
              </li>

              <li>
                <a href="/" className="hover:underline hover:underline-offset-1 cursor-pointer">
                  LOCATIONS IN GOA
                </a>
                {/* <select
                className="select_style bg-transparent outline-none w-full hover:underline cursor-pointer text-sm"
              >
                <option value="" disabled>
                  LOCATIONS IN GOA
                </option>
                <option value="parra">PARRA</option>
                <option value="baga">BAGA</option>
              </select> */}
              </li>
            </ul>

          </div>

          {/* Contact */}
          <div className="xl:-ml-28">
            <h3 className="oswald xl:text-3xl md:text-2xl text-xl tracking-widest mb-8 underline underline-offset-8 inline-block pb-2">
              CONTACT & RESERVATIONS
            </h3>

            <div className="mb-6 text-white montserrat tracking-widest">
              <a
                href="mailto:HELLO@SOHAMVILLAS.COM"
                className="mb-[5%] hover:underline"
              >
                HELLO@SOHAMVILLAS.COM
              </a>
            </div>
            <div className="space-y-2 text-white montserrat tracking-widest mb-7">
              <p>
                <a href="tel:+917767047535" className="hover:underline">
                  +91 7767047535
                </a>
              </p>
              <p>
                <a href="tel:+918866262368" className="hover:underline">
                  +91 8866262368
                </a>
              </p>
              <p>
                <a href="tel:+919510598157" className="hover:underline">
                  +91 9510598157
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Check-In Bar  */}
       <>
        {(!isCollapsed || !isMobile) && (
          <div
            className={`${
              isMobile
              ? isStopped
                ? "relative"
                : "fixed bottom-3"
              : isStopped
                ? "absolute md:bottom-28 lg:bottom-24 2xl:bottom-28"
                : "fixed bottom-3.5"
            } 
            
            md:left-1/2 md:-translate-x-1/2 
            md:w-[95%] lg:w-[80%] 2xl:w-[55%]
            border border-gray-200 bg-gray-200/60 backdrop-blur-lg 
            py-2.5 px-6 shadow-md 
            flex flex-col md:flex-row items-center justify-center md:justify-between gap-4 
            rounded-2xl md:rounded-full 
            z-50 transition-all duration-500`}
          >
            {isMobile && (
              <button
                onClick={() => setIsCollapsed(true)}
                className="absolute -top-1 -right-1 w-5 h-5 border
                          border-[#6b5e4c] text-[#6b5e4c] rounded-full 
                          flex items-center justify-center shadow-md"
              >
                <PiMinusBold />
              </button>
            )}

            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 w-full md:w-auto">
              <label className="text-black text-xs sm:text-sm 2xl:text-lg">
                Check - In & Check - Out:
              </label>

              <div className="bg-white text-black text-xs sm:text-sm px-6 py-2 rounded-full shadow-sm w-44 md:w-auto text-center">
                <div className="relative w-full" ref={calendarRef}>
                  <input
                    type="text"
                    readOnly
                    onClick={() => setShowCalendar(!showCalendar)}
                    value={`${startDate.toLocaleDateString("en-GB")} - ${
                      endDate ? endDate.toLocaleDateString("en-GB") : ""
                    }`}
                    className="bg-transparent outline-none text-center cursor-pointer w-full"  
                  />

                  {showCalendar && (
                    <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-50 shadow-2xl">
                      <DatePicker
                        selected={startDate}
                        onChange={(dates) => {
                          const [start, end] = dates;
                          setStartDate(start);
                          setEndDate(end);
                        }}
                        startDate={startDate}
                        endDate={endDate}
                        selectsRange
                        inline
                        minDate={new Date()}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Book Button */}
            {/* <button
              className="fancy-btn2 w-44 md:w-auto min-w-[140px] md:min-w-[150px]  
                        px-4 py-1.5 text-sm uppercase tracking-wider md:mr-20">
              BOOK NOW
            </button> */}

            <button
              className=" relative inline-flex items-center justify-center w-[140px] h-[35px]
              border border-[#877d6f] rounded-full overflow-hidden text-[14px] uppercase 
              tracking-[1px] bg-[#877d6f] text-white z-10 
              transition-colors duration-500 ease-in-out
              before:absolute before:inset-0
              before:bg-white before:rounded-full before:scale-x-0 before:origin-left
              before:transition-transform before:duration-500 before:ease-in-out before:-z-10
              hover:text-[#877d6f] hover:before:scale-x-100">
              Book now
            </button>

            {/* Plus Button */}
            <div className="hidden md:block relative">
                <div
                  className={`absolute right-3 bottom-9 flex flex-col gap-3 items-center
                    transition-all duration-300
                    ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"}
                  `}
                >
                  <a
                    href="https://www.instagram.com/sohamvillas/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600
                              flex items-center justify-center text-white shadow-lg border-2 border-white"
                  >
                    <FaInstagram size={25} />
                  </a>


                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/+918866262368?text=Hello%2C%20Soham%20Villas%20Team%21%0A%0AI%E2%80%99m%20excited%20to%20inquire%20about%20a%20stay%20with%20you%21%20Here%20are%20the%20details%20I%E2%80%99d%20like%20to%20share%3A%0A%0A-%20Check-in%20Date%3A%20%5BYour%20check-in%20date%5D%0A-%20Check-out%20Date%3A%20%5BYour%20check-out%20date%5D%0A-%20Number%20of%20Guests%3A%20%5BTotal%20number%20of%20guests%5D%0A-%20Approx.%20Budget%3A%20%5BYour%20budget%20range%5D%0A-%20Preferred%20Property%3A%20%5BName%20of%20the%20property%20you%E2%80%99re%20interested%20in%5D%0A-%20Special%20Requests%3A%20%5BAny%20specific%20needs%20or%20wishes%5D%0A%0AI%20can%E2%80%99t%20wait%20to%20hear%20from%20you%20and%20plan%20a%20memorable%20experience%20together%21%0A%0AThank%20you%20so%20much%21%20%F0%9F%98%8A"
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 rounded-full bg-green-500
                              flex items-center justify-center text-white shadow-lg border-2 border-white"
                  >
                    <FaWhatsapp size={25}/>
                  </a>

                  {/* Call */}
                  <a
                    href="tel:+918866262368" target="_blank" rel="noreferrer"
                    className="w-12 h-12 rounded-full bg-blue-500
                              flex items-center justify-center text-white shadow-lg border-2 border-white"
                  >
                    <IoMdCall size={25}/>
                  </a>
                </div>

                {/* MAIN BUTTON */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className={`absolute right-3 -bottom-5
                              w-10 h-10
                              bg-[#6b5e4c]
                              text-white rounded-full
                              flex items-center justify-center
                              shadow-lg transition-all duration-300
                              border border-white/20`}
                  aria-label="Toggle Options"
                >
                  <span
                    className={`transition-transform duration-300 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  >
                    <FaPlus size={18} />
                  </span>
                </button>

              </div>

          </div>
        )}

      {/* ================= FLOATING OPEN BUTTON (MOBILE ONLY) ================= */}
      {isCollapsed && isMobile && (
        <button
          onClick={() => setIsCollapsed(false)}
          className="fixed bottom-1 left-2 border
                     w-9 h-9 border-[#6b5e4c] bg-white
                     hover:bg-[#5a4f40] 
                     text-[#6b5e4c] hover:text-white rounded-full 
                     shadow-lg flex items-center 
                     justify-center text-xl slow-jump
                     transition-all duration-300 z-40"
        >
          <GoArrowUpRight  />
        </button>
      )}
        <div className="md:hidden fixed right-5 bottom-5 z-50">

          {/* OPTIONS */}
          <div
            className={`flex flex-col items-center gap-3 mb-10 transition-all duration-300
              ${isMobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"}
            `}
          >
            {/* Instagram */}
            <a
              href="https://www.instagram.com/sohamvillas/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600
                        flex items-center justify-center text-white shadow-lg border-2 border-white"
            >
              <FaInstagram size={25} />
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/+918866262368?text=Hello%2C%20Soham%20Villas%20Team%21%0A%0AI%E2%80%99m%20excited%20to%20inquire%20about%20a%20stay%20with%20you%21%20Here%20are%20the%20details%20I%E2%80%99d%20like%20to%20share%3A%0A%0A-%20Check-in%20Date%3A%20%5BYour%20check-in%20date%5D%0A-%20Check-out%20Date%3A%20%5BYour%20check-out%20date%5D%0A-%20Number%20of%20Guests%3A%20%5BTotal%20number%20of%20guests%5D%0A-%20Approx.%20Budget%3A%20%5BYour%20budget%20range%5D%0A-%20Preferred%20Property%3A%20%5BName%20of%20the%20property%20you%E2%80%99re%20interested%20in%5D%0A-%20Special%20Requests%3A%20%5BAny%20specific%20needs%20or%20wishes%5D%0A%0AI%20can%E2%80%99t%20wait%20to%20hear%20from%20you%20and%20plan%20a%20memorable%20experience%20together%21%0A%0AThank%20you%20so%20much%21%20%F0%9F%98%8A"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-green-500
                        flex items-center justify-center text-white shadow-lg border-2 border-white"
            >
              <FaWhatsapp size={25} />
            </a>

            {/* Call */}
            <a
              href="tel:+918866262368" target="_blank" rel="noreferrer"
              className="w-10 h-10 rounded-full bg-blue-500
              flex items-center justify-center text-white shadow-lg border-2 border-white">
              <IoMdCall size={25}/>
            </a>
            
          </div>

          {/* MAIN BUTTON */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="w-10 h-10 fixed bottom-2 right-5
                      bg-[#6b5e4c]
                      text-white rounded-full
                      flex items-center justify-center
                      shadow-lg transition-all duration-300
                      border border-white/20"
            aria-label="Toggle Options"
          >
            <span
              className={`transition-transform duration-300 ${
                isMobileOpen ? "rotate-45" : "rotate-0"
              }`}
            >
              <FaPlus size={18} />
            </span>
          </button>
        </div>

      <style>
      {`
        @keyframes slowJump {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .slow-jump {
          animation: slowJump 2s ease-in-out infinite;
        }
      `}
    </style>

    </>
        
        {/* Bottom Line */}
        <div 
          ref={hrLineRef} 
          className="oswald tracking-widest xl:text-2xl text-base border-t border-gray-400 md:mt-28 mt-10 pt-2 -mb-10 flex flex-col md:flex-row justify-between items-center text-gray-200 gap-4"
        >
          <div className="flex xl:gap-8 lg:gap-3 gap-5">
            <a href="/terms" target="_blank" rel="noopener noreferrer">
              <span className="cursor-pointer hover:underline inline-block transition-transform">
                TERMS
              </span>
            </a>

            <a 
              href="/refund-policy" 
              target="_blank" 
              rel="noopener noreferrer"
              className="cursor-pointer hover:underline inline-block transition-transform"
            >
              REFUND POLICY
            </a>

            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
              <span className="cursor-pointer hover:underline inline-block transition-transform">PRIVACY POLICY</span>
            </a>
            
          </div>

          <a href="https://inittechnology.co" target="_blank" rel="noopener noreferrer">
          <p className="text-center text-sm md:text-right hover:underline">
            ALL RIGHTS RESERVED BY BE AT EASE PVT LTD | COPYRIGHTS © INIT TECHNOLOGY
          </p>
          </a>
        </div>

        {/* Scroll To Top Button */}
        <button
          onClick={scrollToTop}
          className="absolute right-10 md:right-20 xl:top-[12%] top-[7.5%] border border-white rounded-full md:p-3 p-2 hover:bg-white hover:text-[#8E8373] transition-all"
        >
          <FaArrowUpLong size={25} />
        </button>
      </div>
    </>
  );
};

export default ShortFooter;