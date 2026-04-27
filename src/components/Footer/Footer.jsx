import React from "react";
import OurServices from "../Footer/OurServices";
import ShortFooter from "./ShortFooter";

const Footer = () => {

  const message = `Hello, Soham Villas Team!

  I’m excited to inquire about a stay with you! Here are the details I’d like to share:

  - Check-in Date: [Your check-in date]
  - Check-out Date: [Your check-out date]
  - Number of Guests: [Total number of guests]
  - Approx. Budget: [Your budget range]
  - Preferred Property: [Name of the property you’re interested in]
  - Special Requests: [Any specific needs or wishes]

  I can’t wait to hear from you and plan a memorable experience together!

  Thank you so much! 😊`;

  const whatsappUrl = `https://wa.me/918866262368?text=${encodeURIComponent(message)}`;

  return (
    <div>
    <div
      className="relative w-full h-[450px] min-[2560px]:h-[650px] bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage:
          "url('https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/4edc78e2-6ec6-4bd2-5e8b-595541845900/public')",
      }}
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="montserrat relative z-10 text-center px-4 max-w-2xl">
        <h2 className="text-white text-lg md:text-2xl leading-relaxed">
          Don’t hesitate with your questions, our <br />
          Villa Advisor is here, solely for your curiosity
        </h2> 

        <button
          onClick={() => window.open(whatsappUrl, "_blank")}
          className="mt-10 md:px-8 px-4 py-1 border border-white text-white bg-white/10 backdrop-blur-md rounded-full 
          hover:bg-white hover:text-black transition-all duration-500"
        >
          TALK TO OUR VILLA ADVISOR
        </button>

      </div>
    </div> 

    <OurServices />
    <ShortFooter />
    </div>
  );
};

export default Footer;
