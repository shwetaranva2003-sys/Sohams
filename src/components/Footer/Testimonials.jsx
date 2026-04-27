import React from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Custom Arrow Components
const NextArrow = ({ onClick }) => (
  <button
    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-[#737070] text-white p-1 rounded-full hover:bg-black transition-all shadow-lg"
    onClick={onClick}
  >
    <ChevronRight size={20} />
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-[#737070] text-white p-1 rounded-full hover:bg-black transition-all shadow-lg"
    onClick={onClick}
  >
    <ChevronLeft size={20} />
  </button>
);

const Testimonials = () => {
  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 500,
    slidesToShow: 3, 
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1280, 
        settings: {
          slidesToShow: 3,  
        },
      },
      {
        breakpoint: 1024, 
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, 
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const reviews = [
    {
      title: "VILLA SERENITY",
      text: "Fantastic villa with all the described amenities and services. Our family had a very comfortable stay. The space itself is very private but easily walkable to get basic groceries and even the beach (15-20 minute walk) Very unique upper floor with a media room and jacuzzi.!",
      author: "MEHLAM, MORRISVILLE, NC",
    },
    {
      title: "AQUA GRANDIOSA",
      text: " I stayed at aqua grandiosa from 4th of nov till 8th nov. It was a great stay. It was my first experience with airbnb as well. Apartment was very clean. Location was near to club cabana and it was just 5 mins drive to baga beach. I will give it 5 star rating",
      author: "TANUJ, INDIA",
    },
    {
      title: "VILLA SERENITY",
      text: "Villa is beautiful, well furnished and spacious. The house is neat and clean and very well maintained. Kitchen is fully equipped. Location of the house is good. Less than 10 minutes drive to the beach. There are some grocery and vegetable shops nearby to buy some daily stuff.",
      author: "SEEMA, INDIA",
    },
    {
      title: "VILLA VERA G-7",
      text: "Pictures just don't do justice to the place.. it was an amazing place.. my 2 year old just loved the pool n garden area ❤️❤️ Value for money!! We had a Really calming n relaxing stay",
      author: "BHANU, INDIA",
    },
    {
      title: "VILLA CELEBRATION",
      text: "Ambiance of Villa Celebration is jubilant. Vimal has personally arranged and helped us to make our Goan stay memorable. Standard of Cleanliness of the place is nice. Staff are friendly. The place is strategically located between the markets & beaches. I wish them all success... ",
      author: "LAKSHMI MURTHY, INDIA",
    },
    {
      title: "VILLA CELEBRATION",
      text: "A remarkable villa with remarkable hosts. Everything was perfect for our group. Thank you so much! Next time we are in Goa, we will stay again!",
      author: "JAMES, BRISTOL, UK",
    },
  ];

  return (
    <div className="py-8 px-6 md:px-12">
      <div className="max-w-7xl mx-auto min-[2560px]:max-w-[80vw]">
        <h2 className="title text-center text-3xl md:text-4xl tracking-[0.1em] text-[#877D6F] mb-12 uppercase">
          Testimonials
        </h2>

        <div className="relative">
          <Slider {...settings}>
            {reviews.map((item, index) => (
              <div key={index} className="px-3 pb-8 outline-none">
                <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 
                h-[420px] flex flex-col justify-between overflow-hidden">
                  
                  <div>
                    <h3 className="oswald text-xl font-medium tracking-[0.1em] mb-6 text-black uppercase pb-1 inline-block">
                      {item.title}
                    </h3>
                    <p className="montserrat text-black leading-relaxed text-[0.9rem]">
                      “{item.text}”
                    </p>
                  </div>

                  <div className="mt-6 oswald">
                    <p className=" tracking-widest text-sm text-black uppercase">
                      {item.author}
                    </p>
                    <p className="text-gray-500 tracking-[0.1em] text-sm mt-1 uppercase">
                      AIRBNB REVIEW
                    </p>
                  </div>
                  
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;