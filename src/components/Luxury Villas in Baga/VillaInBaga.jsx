import React from "react";
import { GiForkKnifeSpoon } from "react-icons/gi";
import { FaWater } from "react-icons/fa";
import { FaUmbrellaBeach } from "react-icons/fa";
import { PiDiscoBall } from "react-icons/pi";

import { IoBedOutline } from "react-icons/io5";
import { PiBowlSteamLight } from "react-icons/pi";
import { LuShieldCheck, LuWifi } from "react-icons/lu";
import { FaSwimmingPool } from "react-icons/fa";
import { GrUserManager } from "react-icons/gr";

import Menubar from "../Menubar/Menubar";

const VillaInBaga = () => {
  return (
    <>
      <Menubar />

      <div className="bg-[#FAFAFA] pt-8 pb-28 max-w-8xl mx-auto p-6 md:p-12 lg:p-14 min-h-screen w-full overflow-hidden">
        
        {/* ----- Section 1 ----- */}
        <div className="mb-5">
          <p className="oswald text-base tracking-[0.2em] uppercase font-bold">
            Luxury Villas in Baga, Goa – Beach, Nightlife & Paradise
          </p>

          <h2 className="montserrat text-md md:text-xl xl:text-xl mt-2">
            Welcome to Baga – North Goa's most iconic beach destination and the ultimate playground for travelers seeking sun, sea, and endless entertainment. 
            Our luxury villas in Baga offer you the perfect base to experience everything this vibrant beach town has to offer, with the added comfort of private pools and luxury for your soul.
          </h2>
        </div>

        <div className="relative">
          <img
            src="https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/938e78f1-1be2-40f1-483a-c979c6232600/public"  
            alt="Apartment"
            className="w-full h-[260px] md:h-[300px] lg:h-[300px] xl:h-[390px] min-[2560px]:h-[50vh] object-cover lg:rounded-3xl rounded-[30px]"
          />
        </div>

        {/* ----- Section 2 ----- */}
        <div className="hidden lg:block">
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-4 gap-8 min-[2560px]:max-w-[85vw] max-w-7xl mx-auto">
          
          <div className="lg:col-span-3">
            <h3 className="oswald text-2xl font-bold mb-4 tracking-wide">Why Choose Baga?</h3>
            <p className="montserrat text-xl text-black leading-relaxed mb-10 max-w-4xl">
              Baga is the heartbeat of North Goa – where beach parties meet water sports, and where every sunset leads to an 
              unforgettable night out. If you're looking for energy, excitement, and easy beach access, Baga is your destination.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
              
              <div className="bg-[#695F4B]/30 p-8 min-h-[350px]">
                <div className="bg-[#333333]/40 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                   <span className="text-2xl text-white"><PiDiscoBall /></span>
                </div>
                <h4 className="montserrat xl:text-2xl text-xl font-bold mb-4">Nightlife Capital</h4>
                <p className="montserrat xl:text-xl text-lg tracking-wider">
                  Home to Tito's Lane, Café Mambo, and countless clubs and bars. The party never stops in Baga.
                </p>
              </div>

              <div className="bg-[#FFFFFF] p-8 min-h-[350px] border-y md:border-y-0 md:border-x border-gray-100">
                <div className="bg-[#6D6148]/40 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                   <span className="text-2xl text-white"><GiForkKnifeSpoon /></span>
                </div>
                <h4 className="montserrat xl:text-2xl text-xl font-bold mb-4">Food Heaven</h4>
                <p className="montserrat xl:text-xl text-lg tracking-wider">
                  From beach shacks serving fresh seafood to fine dining restaurants, Baga has it all – Britto's, St. Anthony's, and more.
                </p> 
              </div>  
  
              <div className="bg-[#695F4B]/30 p-8 min-h-[350px]">
                <div className="bg-[#333333]/40 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                   <span className="text-2xl text-white"><FaWater /></span>
                </div>
                <h4 className="montserrat xl:text-2xl text-xl font-bold mb-4">Water Sports Paradise</h4>
                <p className="montserrat xl:text-xl text-lg tracking-wider">
                  Experience parasailing, jet skiing, windsurfing, banana boat rides, and dolphin spotting trips right from Baga Beach.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#F0EDE9] p-8 min-h-[350px]">
              <div className="bg-[#333333]/50 w-12 h-12 rounded-full flex items-center justify-center mb-6">
                 <span className="text-2xl text-white"><FaUmbrellaBeach /></span>
              </div>
              <h4 className="montserrat xl:text-2xl text-xl font-bold mb-4">Baga Beach – Famous Across India</h4>
              <p className="montserrat xl:text-xl text-lg tracking-wider">
                One of Goa's most popular beaches, perfect for water sports, beach shacks, and sunset views.
              </p>
            </div>
          </div>

        </div>
        </div>

        <div className="lg:hidden mt-10">
          <h3 className="oswald text-xl font-bold mb-4 tracking-tight">Why Choose Baga?</h3>
          <p className="montserrat text-md text-black leading-relaxed mb-8">
            Baga is the heartbeat of North Goa – where beach parties meet water sports, and where every sunset leads to an unforgettable night out. 
            If you're looking for energy, excitement, and easy beach access, Baga is your destination.
          </p>

          <div className="flex overflow-x-auto gap-4 snap-x snap-mandatory scrollbar-hide">
            
            <div className="min-w-[85%] sm:min-w-[60%] bg-[#695F4B]/30 p-8 rounded-sm snap-start">
              <div className="bg-[#333333]/40 w-14 h-14 rounded-full flex items-center justify-center mb-10">
                 <span className="text-2xl text-white"><PiDiscoBall /></span>
              </div>
              <h4 className="montserrat text-xl font-bold mb-4">Nightlife Capital</h4>
              <p className="montserrat text-md tracking-wide">
                Home to Tito's Lane, Café Mambo, and countless clubs and bars. The party never stops in Baga.
              </p>
            </div>

            <div className="min-w-[85%] sm:min-w-[60%] bg-[#FFFFFF] p-8 rounded-sm border border-gray-100 snap-start">
              <div className="bg-[#6D6148]/40 w-14 h-14 rounded-full flex items-center justify-center mb-10">
                 <span className="text-2xl text-white"><GiForkKnifeSpoon /></span>
              </div>
              <h4 className="montserrat text-xl font-bold mb-4">Food Heaven</h4>
              <p className="montserrat text-md tracking-wide">
                From beach shacks serving fresh seafood to fine dining restaurants, Baga has it all – Britto's, St. Anthony's, and more.
              </p>
            </div>

            <div className="min-w-[85%] sm:min-w-[60%] bg-[#695F4B]/30 p-8 rounded-sm snap-start">
              <div className="bg-[#333333]/40 w-14 h-14 rounded-full flex items-center justify-center mb-10">
                 <span className="text-2xl text-white"><FaWater /></span>
              </div>
              <h4 className="montserrat text-xl font-bold mb-4">Water Sports</h4>
              <p className="montserrat text-md tracking-wide">
                Experience parasailing, jet skiing, windsurfing, banana boat rides, and dolphin spotting trips right from Baga Beach.
              </p>
            </div>

            <div className="min-w-[85%] sm:min-w-[60%] bg-[#F0EDE9] p-8 rounded-sm snap-start">
              <div className="bg-[#333333]/50 w-14 h-14 rounded-full flex items-center justify-center mb-10">
                 <span className="text-2xl text-white"><FaUmbrellaBeach /></span>
              </div>
              <h4 className="montserrat text-xl font-bold mb-4">Baga Beach</h4>
              <p className="montserrat text-md tracking-wide">
                One of Goa's most popular beaches, perfect for water sports, beach shacks, and sunset views.
              </p>
            </div>

          </div>
        </div>

        {/* ----- Section 3 ----- */}
       <div className="mt-20 px-4 md:px-6 xl:px-0">

        <div className="max-w-7xl min-[2560px]:max-w-[85vw] mx-auto flex flex-col xl:flex-row items-center min-[2560px]:gap-36 xl:gap-20 gap-6">

          <div className="max-w-2xl min-[2560px]:max-w-4xl xl:max-w-md text-left order-1 xl:order-2">
            <h2 className="oswald text-2xl md:text-3xl font-bold mb-4 tracking-wide">
              Soham Villas Baga – Luxury Redefined
            </h2>

            <p className="montserrat text-base md:text-lg xl:text-xl">
              Our private villas in Baga give you the best of both worlds – the vibrant beach life just minutes away, and a peaceful, luxurious retreat to return to.
            </p>

            <p className="montserrat text-base md:text-lg xl:text-xl mt-4">
              Experience "Luxury for Your Soul" in the heart of North Goa's action.
            </p>
          </div>

          <div className="w-full max-w-2xl min-[2560px]:max-w-6xl order-2 xl:order-1">

            <div className="hidden xl:flex flex-col gap-6">

              <div className="grid grid-cols-3 gap-10 min-[2560px]:gap-28 min-[2560px]:mr-36 mr-28">

                <div className="bg-[#F1F3F5] rounded-xl p-6 flex flex-col items-center justify-center text-center aspect-square">
                  <IoBedOutline className="text-4xl min-[2560px]:text-7xl mb-3" />
                  <span className="montserrat text-base min-[2560px]:text-2xl">Spacious Bedrooms</span>
                </div>

                <div className="bg-[#F1F3F5] rounded-xl p-6 flex flex-col items-center justify-center text-center aspect-square">
                  <PiBowlSteamLight  className="text-4xl min-[2560px]:text-7xl mb-3" />
                  <span className="montserrat text-base min-[2560px]:text-2xl">Modern Kitchens</span>
                </div>

                <div className="bg-[#F1F3F5] rounded-xl p-6 flex flex-col items-center justify-center text-center aspect-square">
                  <LuShieldCheck className="text-4xl min-[2560px]:text-7xl mb-3" />
                  <span className="montserrat text-base min-[2560px]:text-2xl">24/7 Security</span>
                </div>

              </div>

              <div className="grid grid-cols-3 gap-10 ml-28 min-[2560px]:ml-36 min-[2560px]:gap-28">

                <div className="bg-[#F1F3F5] rounded-xl p-6 flex flex-col items-center justify-center text-center aspect-square">
                  <FaSwimmingPool className="text-4xl min-[2560px]:text-7xl mb-3" />
                  <span className="montserrat text-base min-[2560px]:text-2xl">Private Swimming&nbsp;Pool</span>
                </div>

                <div className="bg-[#F1F3F5] rounded-xl p-6 flex flex-col items-center justify-center text-center aspect-square">
                  <LuWifi className="text-4xl min-[2560px]:text-7xl mb-3" />
                  <span className="montserrat text-base min-[2560px]:text-2xl">High-Speed WiFi</span>
                </div>

                <div className="bg-[#F1F3F5] rounded-xl p-6 flex flex-col items-center justify-center text-center aspect-square">
                  <GrUserManager  className="text-4xl min-[2560px]:text-7xl mb-3" />
                  <span className="montserrat text-base min-[2560px]:text-2xl">Daily Housekeeping</span>
                </div>

              </div>

            </div>

              {/* tablet */}
            <div className="hidden md:grid xl:hidden grid-cols gap-6 mt-10">
              <div className="grid grid-cols-3 gap-10 mr-28">
              <div className="bg-[#F1F3F5] rounded-xl p-6 text-center aspect-square"><IoBedOutline  className="mx-auto text-4xl mb-3" /><span>Spacious Bedrooms</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-6 text-center aspect-square"><PiBowlSteamLight className="mx-auto text-4xl mb-3" /><span>Modern Kitchens</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-6 text-center aspect-square"><LuShieldCheck className="mx-auto text-4xl mb-3" /><span>24/7 Security</span></div>
              </div>
              <div className="grid grid-cols-3 gap-10 ml-28">
              <div className="bg-[#F1F3F5] rounded-xl p-6 text-center aspect-square"><FaSwimmingPool className="mx-auto text-4xl mb-3" /><span>Private Swimming&nbsp;Pool</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-6 text-center aspect-square"><LuWifi className="mx-auto text-4xl mb-3" /><span>High-Speed WiFi</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-6 text-center aspect-square"><GrUserManager className="mx-auto text-4xl mb-3" /><span>Daily Housekeeping</span></div>
              </div>  
            </div>

            {/* mobile */}
            <div className="grid grid-cols-2 gap-4 mt-8 md:hidden">

              <div className="bg-[#F1F3F5] rounded-xl p-5 text-center"><IoBedOutline className="mx-auto text-3xl mb-2" /><span className="text-sm">Spacious Bedrooms</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-5 text-center"><PiBowlSteamLight className="mx-auto text-3xl mb-2" /><span className="text-sm">Modern Kitchens</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-5 text-center"><LuShieldCheck className="mx-auto text-3xl mb-2" /><span className="text-sm">24/7 Security</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-5 text-center"><FaSwimmingPool className="mx-auto text-3xl mb-2" /><span className="text-sm">Private Swimming Pool</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-5 text-center"><LuWifi className="mx-auto text-3xl mb-2" /><span className="text-sm">High-Speed WiFi</span></div>
              <div className="bg-[#F1F3F5] rounded-xl p-5 text-center"><GrUserManager className="mx-auto text-3xl mb-2" /><span className="text-sm">Daily Housekeeping</span></div>

            </div>

          </div>

        </div>

       </div>

       {/* -------- Section 4 -------- */}
       <div className="mt-24 px-4 md:px-6 xl:px-0">

        <div className="max-w-6xl mx-auto  text-left">
          <h2 className="oswald text-lg md:text-xl xl:text-2xl font-bold tracking-wide">
            Our Villas in Baga
          </h2>
        </div>

        <div className="min-[2560px]:max-w-[80vw] max-w-6xl mx-auto mt-10">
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
      </div>


        
        
      </div>
    </>
  );
};

export default VillaInBaga;