import React, { useRef } from "react";
import Slider from "react-slick";
import { MdArrowForwardIos, MdArrowBackIosNew  } from "react-icons/md";
import "../HomePage/Home.css"
import Testimonials from "../Footer/Testimonials";
import Footer from "../Footer/Footer";
import Menubar from "../Menubar/Menubar";


const Homepage = () => {
    const sliderRef = useRef(null); 
 
    const images = [
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/1f4fc635-30d2-472a-ac6b-c341f2938500/public",
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f199415e-dcec-4971-b620-c94fb01dfb00/public",
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/bcb6421b-144e-4992-1040-bcbf467a1300/public",
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/2b0c6c61-84f8-488d-85ee-e8381ba6db00/public",
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/23578ce5-344e-4fcc-250d-3837aa238a00/public",
    ];

    const villaData = [
        {
            name: "HOUSE OF BASHŌ",
            description: "We bring to you the House of Bashō - The perfect Balinese respite in our 8 bedroom villa awaits you.",
            price: "95,000/-",
            image: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/4edc78e2-6ec6-4bd2-5e8b-595541845900/public"
        },
        {
            name: "HOUSE OF TĀO",
            description: "At House of Tāo, hospitality is not just about where you stay — it's about how you feel.",
            price: "1,20,000/-",
            image: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/15ec4d20-0c51-46ea-f569-93194a31e600/public"
        },
        {
            name: "VILLA CELEBRATION",
            description: "Your tranquil getaway is here with our grand 6-Bedroom Villa, thoughtfully designed for your exquisite escape.",
            price: "55,000/-",
            image: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9276b15a-a56d-42ee-3cc1-d5c2f2abef00/public"
        }
    ];

    const settings = { 
        dots: false,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 6000,
        speed: 800,
    };

    return ( 
        <div>
        <Menubar />
        <div className="min-h-screen bg-[#FAFAFA] montserrat w-full overflow-hidden">
            <div className="p-6 md:p-12 lg:p-14">
                <div className="max-w-8xl mx-auto mb-6">
                    <p className="oswald text-base tracking-[0.2em] text-black uppercase mb-4">Home</p>
                    <h1 className="text-lg md:text-xl xl:text-2xl max-w-4xl tracking-wide">
                        <span className="text-black/60">We make the</span> world of luxury, meet the comfort of home, with our crafted collection of{" "}
                        <span className="text-black/60">villas and apartments.</span>
                    </h1>
                </div>

                {/* Carousel */}
                <div className="relative w-full mb-20">
                    <button
                        onClick={() => sliderRef.current.slickPrev()}
                        className="absolute left-4 bottom-0 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white text-xl p-1 lg:w-6 lg:h-6 w-5 h-5 rounded-full flex items-center justify-center backdrop-blur-sm transition"
                    >
                        <MdArrowBackIosNew  />
                    </button>

                    <button
                        onClick={() => sliderRef.current.slickNext()}
                        className="absolute right-4 bottom-0 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white text-xl p-1 lg:w-6 lg:h-6 w-5 h-5 rounded-full flex items-center justify-center backdrop-blur-sm transition"
                    >
                        <MdArrowForwardIos  />
                    </button>

                    <Slider ref={sliderRef} {...settings}>
                        {images.map((image, index) => (
                            <div key={index}>
                                <img
                                    src={image}
                                    alt={`slide-${index}`}
                                    className="
                                        w-full h-[300px] md:h-[380px] lg:h-[390px]
                                        xl:h-[450px] 4k:h-[500px] min-[1920px]:h-[650px] 
                                        min-[2560px]:h-[800px] object-cover rounded-3xl"
                                    />
                            </div>
                        ))}
                    </Slider>
                </div>

                {/* Villa Cards */}
                <div className="max-w-7xl mx-auto min-[2560px]:max-w-[80vw]">
                    <div className="text-center mb-12">
                        <h2 className="text-xl md:text-2xl font-light">
                            <span className="text-black/60">All Of The Best </span>Villas In Goa,
                        </h2>
                        <h2 className="text-xl md:text-2xl font-light">
                            At Your <span className="text-black/60">Avail.</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 lg:grid-cols-2 gap-20 mb-12">
                        {villaData.map((villa, idx) => (
                            <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-md flex flex-col 2xl:h-full min-[2560px]:h-[60vh]">
                                <div className="p-4">
                                    <img
                                        src={villa.image}
                                        alt={villa.name}
                                        className="w-full h-64 2xl:h-64 min-[2560px]:h-[30vh] object-cover rounded-3xl"
                                    />
                                </div>
                                <div className="px-6 pb-8 flex flex-col flex-grow">
                                    <h3 className="2xl:text-xl text-lg min-[2560px]:text-3xl tracking-[0.2em] mb-3 2xl:mb-3 min-[2560px]:mb-6 uppercase oswald">{villa.name}</h3>
                                    <p className="text-black text-sm 2xl:text-base min-[2560px]:text-2xl leading-relaxed mb-10 flex-grow">
                                        {villa.description}
                                    </p>
                                    <div className="flex justify-between items-end">
                                        <div>
                                            <p className="text-base 2xl:text-base min-[2560px]:text-2xl">{villa.price}<br className="md:hidden block"/> Per night</p>
                                            <p className="text-sm 2xl:text-sm min-[2560px]:text-xl text-gray-500">(*Exclusive of taxes)</p>
                                        </div>
                                        {/* <button className="fancy-btn px-2 py-1 2xl:px-2 2xl:py-1 min-[2560px]:px-6 min-[2560px]:py-3">
                                            BOOK NOW
                                        </button> */}
                                        <button
                                            className=" relative inline-flex items-center justify-center w-[140px] h-[35px]
                                            border border-[#333333] rounded-full overflow-hidden text-[14px] uppercase 
                                            tracking-[1px] bg-[#333333] text-white z-10
                                            transition-colors duration-500 ease-in-out
                                            before:absolute before:inset-0
                                            before:bg-white before:rounded-full before:scale-x-0 before:origin-left
                                            before:transition-transform before:duration-500 before:ease-in-out before:-z-10
                                            hover:text-[#333333] hover:before:scale-x-100" >
                                            Book now
                                        </button>

                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-center mt-10">
                        {/* <button className="px-12 py-1 2xl:px-12 2xl:py-1 min-[2560px]:px-16 min-[2560px]:py-2 ">
                            Show&nbsp;All
                        </button> */}
                        <button
                            className="
                            relative inline-flex items-center justify-center  w-[180px] h-[40px]
                            border border-[#333333] rounded-full overflow-hidden cursor-pointer bg-transparent  text-[#333333]
                            uppercase tracking-[2px] z-10
                            transition-colors duration-500 ease-in-out
                            before:absolute before:inset-0 before:bg-[#333333] before:rounded-full] before:scale-x-0 before:origin-left
                            before:transition-transform before:duration-500 before:ease-in-out
                            before:-z-10 hover:text-white hover:before:scale-x-100">
                            Show&nbsp;All
                        </button>

                    </div>
                </div>

                {/* full img */}
                <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] h-[600px] min-[2560px]:h-[800px] overflow-hidden group cursor-pointer mt-20">

                    <img
                        src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9276b15a-a56d-42ee-3cc1-d5c2f2abef00/public"
                        alt="img"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white mb-10">

                        <h2 className="title text-2xl md:text-5xl tracking-[0.1em] uppercase mb-12 text-center drop-shadow-lg">
                            The Soham Experience
                        </h2>

                        <div className="relative flex items-center justify-center">
                            <div className="absolute w-32 h-32 md:w-40 md:h-40 rounded-full border border-white/20 animate-pulse" />

                            <button className="w-24 h-24 md:w-28 md:h-28 rounded-full border border-white/60 bg-white/10 backdrop-blur-md flex items-center justify-center text-center p-4 hover:bg-white/30 transition-all duration-500">
                                <span className="montserrat text-[12px] md:text-sm tracking-[0.2em] uppercase leading-tight">
                                    See&nbsp;Full <br /> View
                                </span>
                            </button>
                        </div>

                    </div>
                </div>

                {/* Testimonials */}
                <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#FAFAFA] mt-[-45px] pt-10 pb-5 rounded-t-[60px] z-20">
                <Testimonials />
                </div>

                {/* Footer */}
                <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
                <Footer />         
                </div>
            </div>
        </div>
        </div>
    );
};

export default Homepage;