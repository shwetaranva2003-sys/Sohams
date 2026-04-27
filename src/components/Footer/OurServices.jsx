import React from "react";

const OurServices = () => {
  return (
    <section className="w-full py-16 bg-[#f5f5f5]">
      <div className="max-w-6xl mx-auto px-6 min-[2560px]:max-w-[60vw]">
        
        <h2 className="title text-center text-4xl tracking-widest text-[#877D6F] mb-12">
          OUR SERVICES
        </h2>

        <div className="space-y-10 mb-20">

        <div className="flex items-center justify-between">
          <div className="title flex items-center md:gap-4 gap-2">
            <span className="md:text-2xl text-lg">
              01
            </span>
            <h3 className="md:text-2xl text-lg tracking-widest text-black">
              PROPERTY MANAGEMENT
            </h3>
          </div>

          <a href="/">
          <button className="text-lg text-black hover:underline transition">
            Read more
          </button>
          </a>
        </div>

        <div className="flex items-center justify-between">
          <div className="title flex items-center md:gap-4 gap-2">
            <span className="md:text-2xl text-lg">
              02
            </span>
            <h3 className="md:text-2xl text-lg tracking-widest text-black">
              CONCIERGE SERVICES
            </h3>
          </div>

          <a href="ConciergeServices">
          <button className="text-lg text-black hover:underline transition">
            Read more
          </button>
          </a>
        </div>

      </div>


        <a href="https://www.airbnb.co.in/users/show/6284962" target="_blank" rel="noreferrer">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9276b15a-a56d-42ee-3cc1-d5c2f2abef00/public"
              alt="Luxury Bedroom"
              className="w-full rounded-[40px] object-cover min-[2560px]:h-[35vh] min-[2560px]:w-[65vh]"
            />
          </div>

          <div className="text-center">
            <p className="oswald tracking-[3px] text-xl text-black mb-6">
              OUR TRUSTED BOOKING PARTNER
            </p>
 
            <h2 className="title text-5xl tracking-widest mb-6">
              AIRBNB
            </h2>

            <div className="flex justify-center gap-3 mb-6">
              <span className="w-2 h-2 bg-[#877D6F] rounded-full"></span>
              <span className="w-2 h-2 bg-[#877D6F] rounded-full"></span>
              <span className="w-2 h-2 bg-[#877D6F] rounded-full"></span>
              <span className="w-2 h-2 bg-[#877D6F] rounded-full"></span>
              <span className="w-2 h-2 bg-[#877D6F] rounded-full"></span>
            </div>

            <h3 className="oswald text-2xl font-semibold tracking-widest">
              4.9/5 SUPERHOST
            </h3>
          </div>

        </div>
        </a>
      </div>
    </section>
  );
};

export default OurServices;
