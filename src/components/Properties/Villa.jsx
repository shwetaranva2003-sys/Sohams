import React, { useState, useRef, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Plus, Minus, X } from 'lucide-react'; 
import { FaRegCalendarAlt } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { IoIosSearch } from "react-icons/io";
import { IoIosCloseCircleOutline } from "react-icons/io";
import Menubar from "../Menubar/Menubar";
import Footer from "../Footer/Footer";

const Villa = () => {
  // popup
  const [isOpen, setIsOpen] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);

  // date
  const [showCalendar, setShowCalendar] = useState(false);
  const [startDate, setStartDate] = useState(new Date());

    const [endDate, setEndDate] = useState(() => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      return tomorrow;
    });


  const calendarRef = useRef(null);

  useEffect(() => {
  const handleClickOutside = (event) => {
    if (calendarRef.current && !calendarRef.current.contains(event.target)) {
      setShowCalendar(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


  return (
    <>
      <Menubar />

      <div className="bg-[#FAFAFA] pt-10 pb-28 max-w-8xl mx-auto p-6 md:p-12 lg:p-14 min-h-screen w-full overflow-hidden">
       
        <div className="mb-8">
          <p className="oswald text-base tracking-[0.2em] uppercase">
            RESERVE YOUR VILLA
          </p>

          <h2 className="montserrat text-lg md:text-xl xl:text-2xl mt-2 max-w-2xl">
            <span className="text-black/60">We make the</span> world of luxury, meet the comfort of home, with our crafted collection of{" "}
            <span className="text-black/60">villas and apartments.</span>
          </h2>
        </div>

        <div className="relative">
          <img
            src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9b61f765-f260-45e9-654a-af9a05fab600/public"  
            alt="Apartment"
            className="w-full h-[260px] md:h-[350px] lg:h-[440px] min-[2560px]:h-[50vh] object-cover lg:rounded-3xl rounded-[30px]"
          />

          {/* laptop */}
          <div className="hidden lg:block">
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 
                xl:w-[92%] w-[80%] xl:max-w-5xl max-w-4xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)] 
                rounded-md flex items-center min-h-[90px] border border-gray-100/50">
            <div className="flex-1 flex flex-col items-center justify-center px-6 h-full">
              <span className="xl:text-[18px] text-[16px] text-[#8C867A] uppercase mb-2">
                CHECK - IN & CHECK - OUT
              </span>

              <div className="relative w-full max-w-[260px]" ref={calendarRef}>
                <input
                  type="text"
                  readOnly
                  onClick={() => setShowCalendar(!showCalendar)}
                  value={`${startDate.toLocaleDateString("en-GB")} - ${
                    endDate ? endDate.toLocaleDateString("en-GB") : ""
                  }`}
                  className="xl:text-[18px] text-[16px] tracking-tight text-center bg-transparent outline-none cursor-pointer w-full"
                />

                {showCalendar && (
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 shadow-2xl">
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

            <div className="h-12 w-[1px] bg-gray-200"></div>

            <div className="relative" ref={wrapperRef}>
            <div 
              onClick={() => setIsOpen(!isOpen)}
              className="flex-1 flex items-center justify-center px-6 h-full  cursor-pointer"
            >
              <span className="xl:text-[18px] text-[16px]">
                {adults} Adult{adults > 1 ? 's' : ''} & {children} Children 
              </span>
            </div>

            {isOpen && (
              <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-[320px] bg-white rounded-xl shadow-2xl border border-gray-100 z-50 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold">Reserve</h3>
                  <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-black">
                    <X size={20} />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 border-b border-gray-50">
                  <span className="text-lg font-medium text-gray-700">{adults} Adult</span>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setAdults(Math.max(1, adults - 1))}
                      className="w-10 h-10 flex items-center justify-center border rounded-lg text-gray-400 hover:border-black hover:text-black transition-all"
                    >
                      <Minus size={18} />
                    </button>
                    <button 
                      onClick={() => setAdults(adults + 1)}
                      className="w-10 h-10 flex items-center justify-center border rounded-lg text-gray-400 hover:border-black hover:text-black transition-all"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between py-4">
                  <span className="text-lg font-medium text-gray-700">{children} Children</span>
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => setChildren(Math.max(0, children - 1))}
                      className="w-10 h-10 flex items-center justify-center border rounded-lg text-gray-400 hover:border-black hover:text-black transition-all"
                    >
                      <Minus size={18} />
                    </button>
                    <button 
                      onClick={() => setChildren(children + 1)}
                      className="w-10 h-10 flex items-center justify-center border rounded-lg text-gray-400 hover:border-black hover:text-black transition-all"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

            <div className="h-12 w-[1px] bg-gray-200"></div>

            <div className="flex-1 flex items-center justify-center gap-10 px-8 h-full">
              
              <button className="text-[#8C867A] transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button 
              // onClick={() => window.location.reload()}
              className="flex items-center gap-2 xl:text-[18px] text-[16px] text-[#8C867A] transition-colors">
                <span className=" ">clear filter</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <circle cx="12" cy="12" r="9" strokeWidth={1} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 9l-6 6M9 9l6 6" />
                </svg>
              </button>
            </div>

          </div>
          </div>

          {/* mobile */}
          <div className="block lg:hidden">
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 
                w-[90%] max-w-md bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)] rounded-md 
                flex items-center justify-between px-6 py-4 border border-gray-100 z-50">

              {/* Calendar Button */}
              <button 
                onClick={() => { setShowCalendar(!showCalendar); setIsOpen(false); }}
                className="flex flex-col items-center text-[#8C867A]"
              >
                <FaRegCalendarAlt size={20}/>
              </button>
              {showCalendar && (
                <div className="absolute w-full top-10 left-1/2 -translate-x-1/2 z-50">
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

              {/* Person Button  */}
              <div className="relative" ref={wrapperRef}>
                <button 
                  onClick={() => { setIsOpen(!isOpen); setShowCalendar(false); }}
                  className="flex flex-col items-center text-[#8C867A]"
                >
                  <IoPerson size={20}/>
                </button>

                {isOpen && (
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[300px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 p-5">
                   
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-xl font-medium text-black">Reserve</h3>
                      <button onClick={() => setIsOpen(false)} className="text-black">
                        <X size={20} />
                      </button>
                    </div>

                    <div className="w-full border border-black rounded-xl p-4 mb-4">
                      <span className="text-lg font-normal">
                        {adults} Adult{adults !== 1 ? 's' : ''}, {children} Children
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl mb-3">
                      <span className="text-lg text-black">{adults} Adult</span>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setAdults(Math.max(1, adults - 1))}
                          className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50"
                        >
                          <Minus size={18} className="text-gray-400" />
                        </button>
                        <button 
                          onClick={() => setAdults(adults + 1)}
                          className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50"
                        >
                          <Plus size={18} className="text-gray-400" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-gray-100 rounded-xl">
                      <span className="text-lg text-black">{children} Children</span>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setChildren(Math.max(0, children - 1))}
                          className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50"
                        >
                          <Minus size={18} className="text-gray-400" />
                        </button>
                        <button 
                          onClick={() => setChildren(children + 1)}
                          className="w-10 h-10 flex items-center justify-center border border-gray-200 rounded-xl hover:bg-gray-50"
                        >
                          <Plus size={18} className="text-gray-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <button className="text-[#8C867A]">
                <IoIosSearch size={20}/>
              </button>

              <button className="text-[#8C867A]">
                <IoIosCloseCircleOutline size={20}/>
              </button>
            </div>
          </div>
        </div>

        {/* 2 */}
        <div className="min-[2560px]:max-w-[80vw] max-w-6xl mx-auto mt-20">
        <div className="space-y-10">
              {/* card 1 */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200 flex flex-col lg:flex-row gap-8">

            <div className="xl:w-[30vw] lg:w-[38vw]">
                <img
                src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/4edc78e2-6ec6-4bd2-5e8b-595541845900/public" 
                alt="Aqua Grandiosa"
                className="w-full  min-[2560px]:h-[400px] xl:h-[275px] lg:h-[220px] md:h-[320px] h-[250px] object-cover rounded-[50px]"
                />
            </div>

            <div className="lg:w-2/3 flex flex-col justify-center montserrat">
                <h3 className="oswald tracking-[3px] text-lg font-semibold uppercase">
                HOUSE OF BASHŌ
                </h3>

                <p className=" mt-3 leading-relaxed">
                We bring to you the House of Basho-The perfect Balinese respite in our 8 bedroom villa awaits you.
                </p>

                <hr className="my-4 border-gray-400" />

                <p className=" tracking-wide">
                22 GUESTS | 8 BEDROOMS | 10 BATHROOMS
                </p>

                <p className="mt-4 text-lg text-gray-800">
                95,000/- Per night
                </p>
                <span className="text-sm text-gray-500">
                (*Exclusive of taxes)
                </span>

                <div className="flex gap-4 mt-6">
                {/* <button className="px-6 py-1.5 bg-gray-500 text-white rounded-full">
                    SOLD OUT
                </button> */}

                {/* <button className="px-6 py-2 bg-gray-800 text-white rounded-full hover:bg-black transition">
                    VIEW DETAILS
                </button> */}
                <button
                 className=" relative inline-flex items-center justify-center w-[145px] h-[35px]
                 border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
                 tracking-[1px] bg-[#333333] text-white z-10
                 transition-colors duration-500 ease-in-out
                 before:absolute before:inset-0
                 before:bg-white before:rounded-full before:scale-x-0 before:origin-left
                 before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                 hover:text-[#333333] hover:before:scale-x-100" >
                 VIEW DETAILS
                </button>
                </div>
            </div>
            </div>

              {/* card 2 */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200 flex flex-col lg:flex-row gap-8">

            <div className="xl:w-[30vw] lg:w-[38vw]">
                <img
                src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/15ec4d20-0c51-46ea-f569-93194a31e600/public" 
                alt="Aqua Grandiosa"
                className="w-full  min-[2560px]:h-[400px] xl:h-[275px] lg:h-[220px] md:h-[320px] h-[250px] object-cover rounded-[50px]"
                />
            </div>

            <div className="lg:w-2/3 flex flex-col justify-center montserrat">
                <h3 className="oswald tracking-[3px] text-lg font-semibold uppercase">
                HOUSE OF TĀO
                </h3>

                <p className=" mt-3 leading-relaxed">
                  At House of Tāo, hospitality is not just about where you stay — it's about how you feel.
                </p>

                <hr className="my-4 border-gray-400" />

                <p className=" tracking-wide">
                12 GUESTS | 5 BEDROOMS | 6 BATHROOMS
                </p>

                <p className="mt-4 text-lg text-gray-800">
                1,20,000/- Per night
                </p>
                <span className="text-sm text-gray-500">
                (*Exclusive of taxes)
                </span>

                <div className="flex gap-4 mt-6">
                <button
                 className=" relative inline-flex items-center justify-center w-[145px] h-[35px]
                 border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
                 tracking-[1px] bg-[#333333] text-white z-10
                 transition-colors duration-500 ease-in-out
                 before:absolute before:inset-0
                 before:bg-white before:rounded-full before:scale-x-0 before:origin-left
                 before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                 hover:text-[#333333] hover:before:scale-x-100" >
                 VIEW DETAILS
                </button>
                </div>
            </div>
            </div>

             {/* card 3 */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200 flex flex-col lg:flex-row gap-8">

            <div className="xl:w-[30vw] lg:w-[38vw]">
                <img
                src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9276b15a-a56d-42ee-3cc1-d5c2f2abef00/public" 
                alt="Aqua Grandiosa"
                className="w-full  min-[2560px]:h-[400px] xl:h-[275px] lg:h-[220px] md:h-[320px] h-[250px] object-cover rounded-[50px]"
                />
            </div>

            <div className="lg:w-2/3 flex flex-col justify-center montserrat">
                <h3 className="oswald tracking-[3px] text-lg font-semibold uppercase">
                VILLA CELEBRATION
                </h3>

                <p className=" mt-3 leading-relaxed">
                  Your tranquil getaway is here with our grand 6-Bedroom Villa, thoughtfully designed for your exquisite escape.
                </p>

                <hr className="my-4 border-gray-400" />

                <p className=" tracking-wide">
                14 GUESTS | 6 BEDROOMS | 7 BATHROOMS
                </p>

                <p className="mt-4 text-lg text-gray-800">
                55,000/- Per night
                </p>
                <span className="text-sm text-gray-500">
                (*Exclusive of taxes)
                </span>

                <div className="flex gap-4 mt-6">
                <button
                 className=" relative inline-flex items-center justify-center w-[145px] h-[35px]
                 border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
                 tracking-[1px] bg-[#333333] text-white z-10
                 transition-colors duration-500 ease-in-out
                 before:absolute before:inset-0
                 before:bg-white before:rounded-full before:scale-x-0 before:origin-left
                 before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                 hover:text-[#333333] hover:before:scale-x-100" >
                 VIEW DETAILS
                </button>
                </div>
            </div>
            </div>

            {/* card 4 */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200 flex flex-col lg:flex-row gap-8">

            <div className="xl:w-[30vw] lg:w-[38vw]">
                <img
                src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8f2ee8b7-6293-44d7-0561-66937cdd9a00/public" 
                alt="Aqua Grandiosa"
                className="w-full  min-[2560px]:h-[400px] xl:h-[275px] lg:h-[220px] md:h-[320px] h-[250px] object-cover rounded-[50px]"
                />
            </div>

            <div className="lg:w-2/3 flex flex-col justify-center montserrat">
                <h3 className="oswald tracking-[3px] text-lg font-semibold uppercase">
                VILLA SERENITY
                </h3>

                <p className=" mt-3 leading-relaxed">
                  Discover your slice of calm and serene tucked in this beautiful 6 bedroom villa that combines modern opulence with old world charm.
                </p>

                <hr className="my-4 border-gray-400" />

                <p className=" tracking-wide">
                14 GUESTS | 6 BEDROOMS | 6 BATHROOMS
                </p>

                <p className="mt-4 text-lg text-gray-800">
                55,000/- Per night
                </p>
                <span className="text-sm text-gray-500">
                (*Exclusive of taxes)
                </span>

                <div className="flex gap-4 mt-6">
                <button
                 className=" relative inline-flex items-center justify-center w-[145px] h-[35px]
                 border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
                 tracking-[1px] bg-[#333333] text-white z-10
                 transition-colors duration-500 ease-in-out
                 before:absolute before:inset-0
                 before:bg-white before:rounded-full before:scale-x-0 before:origin-left
                 before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                 hover:text-[#333333] hover:before:scale-x-100" >
                 VIEW DETAILS
                </button>
                </div>
            </div>
            </div>

            {/* card 5 */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200 flex flex-col lg:flex-row gap-8">

            <div className="xl:w-[30vw] lg:w-[38vw]">
                <img
                src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/35dbcc1d-9094-4d19-d210-53e192896200/public" 
                alt="Aqua Grandiosa"
                className="w-full  min-[2560px]:h-[400px] xl:h-[275px] lg:h-[220px] md:h-[320px] h-[250px] object-cover rounded-[50px]"
                />
            </div>

            <div className="lg:w-2/3 flex flex-col justify-center montserrat">
                <h3 className="oswald tracking-[3px] text-lg font-semibold uppercase">
                VILLA ARCADIA
                </h3>

                <p className=" mt-3 leading-relaxed">
                  Experience the nostalgia of simpler times with this 6-bedroom Villa, a perfect balance of serenity and sophistication.
                </p>

                <hr className="my-4 border-gray-400" />

                <p className=" tracking-wide">
                14 GUESTS | 6 BEDROOMS | 6 BATHROOMS
                </p>

                <p className="mt-4 text-lg text-gray-800">
                55,000/- Per night
                </p>
                <span className="text-sm text-gray-500">
                (*Exclusive of taxes)
                </span>

                <div className="flex gap-4 mt-6">
                <button
                 className=" relative inline-flex items-center justify-center w-[145px] h-[35px]
                 border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
                 tracking-[1px] bg-[#333333] text-white z-10
                 transition-colors duration-500 ease-in-out
                 before:absolute before:inset-0
                 before:bg-white before:rounded-full before:scale-x-0 before:origin-left
                 before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                 hover:text-[#333333] hover:before:scale-x-100" >
                 VIEW DETAILS
                </button>
                </div>
            </div>
            </div>

            {/* card 6 */}
            <div className="bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-gray-200 flex flex-col lg:flex-row gap-8">

            <div className="xl:w-[30vw] lg:w-[38vw]">
                <img
                src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/ebed53d0-5111-4814-ce1d-21fda93a1c00/public" 
                alt="Aqua Grandiosa"
                className="w-full  min-[2560px]:h-[400px] xl:h-[275px] lg:h-[220px] md:h-[320px] h-[250px] object-cover rounded-[50px]"
                />
            </div>

            <div className="lg:w-2/3 flex flex-col justify-center montserrat">
                <h3 className="oswald tracking-[3px] text-lg font-semibold uppercase">
                VILLA LUXO
                </h3>

                <p className=" mt-3 leading-relaxed">
                  Your luxurious Baga retreat awaits, Immerse in opulence at our 5 bedroom villa with dips in your private pool.
                </p>

                <hr className="my-4 border-gray-400" />

                <p className=" tracking-wide">
                12 GUESTS | 5 BEDROOMS | 6 BATHROOMS
                </p>

                <p className="mt-4 text-lg text-gray-800">
                35,000/- Per night
                </p>
                <span className="text-sm text-gray-500">
                (*Exclusive of taxes)
                </span>

                <div className="flex gap-4 mt-6">
                <button
                 className=" relative inline-flex items-center justify-center w-[145px] h-[35px]
                 border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
                 tracking-[1px] bg-[#333333] text-white z-10
                 transition-colors duration-500 ease-in-out
                 before:absolute before:inset-0
                 before:bg-white before:rounded-full before:scale-x-0 before:origin-left
                 before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                 hover:text-[#333333] hover:before:scale-x-100" >
                 VIEW DETAILS
                </button>
                </div>
            </div>
            </div>
        </div>
        </div>

          {/* 3 */}
            <div className="min-[2560px]:max-w-[80vw] max-w-6xl mx-auto pt-10">
            <div className="bg-[#EBE8E0] rounded-xl py-14 px-3 md:px-20 text-center">

                <h2 className="title text-2xl md:text-4xl tracking-[0.1em] uppercase">
                Are you a group seeking the perfect getaway in Goa?
                </h2>

                <p className="montserrat mt-6 text-lg md:text-xl leading-relaxed">
                Look no further! Whether you’re planning a family reunion, a friends’ retreat, or a team-building getaway, we will assist you in creating unforgettable memories.
                </p>

                <p className="montserrat mt-6 text-lg md:text-xl leading-relaxed">
                For group reservation, reach out to us now on
                </p>

                <p className="montserrat mt-4 text-lg md:text-xl tracking-wide text-gray-900">
                 <a href="tel:+917767047535"><span className="hover:underline">+91 77670 47535 </span></a>/{" "}
                 <a href="tel:+918866262368"><span className="hover:underline">+91 88662 62368 </span></a>/{" "}
                 <a href="tel:+919510598157"><span className="hover:underline">+91 95105 98157 </span></a>
                </p>

            </div>
            </div>
      </div>
      <Footer />
    </>
  );
};

export default Villa;
