import React, { useState, useRef } from "react";

const ItineraryPdfElementor = () => {
    // image 
  const [images, setImages] = useState({});
  const fileInputRefs = useRef({});

  const openFilePicker = (key) => {
    if (fileInputRefs.current[key]) {
      fileInputRefs.current[key].click();
    }
  };

  const handleImageUpload = (e, key) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "image/webp") {
      alert("Only WEBP images allowed");
      return;
    }
    const imageUrl = URL.createObjectURL(file);
    setImages((prev) => ({
      ...prev,
      [key]: imageUrl,
    }));
  };

 
   // count
   const [formData, setFormData] = useState({
   
   });
   const [activeField, setActiveField] = useState(null);
   
   const handleChange = (field, value) => {
     setFormData((prev) => ({
       ...prev,
       [field]: value,
     }));
   };

   const [pages, setPages] = useState([1]); 
   const addPage = () => {
  setPages((prev) => [...prev, prev.length + 1]);
};

//page 6
const [recommendationCities,] = useState([
  { id: 'city_1', name: 'JAIPUR', hotels: [{id: 1}, {id: 2}, {id: 3}] },
  { id: 'city_2', name: 'JODHPUR', hotels: [{id: 1}, {id: 2}, {id: 3}] },
]);

const chunkArray = (arr, size) => {
  return arr.reduce((acc, _, i) => (i % size ? acc : [...acc, arr.slice(i, i + size)]), []);
};

// ===== page 4 =====
const sections = [
  { key: "Arrival", day: "Day1" },
  { key: "JaipurJodhpur", day: "Day2" },
  { key: "JaisalmerUdaipur", day: "Day3" },
  { key: "Departure1", day: "Day4" },
  { key: "Departure2", day: "Day5" },
  { key: "Departure", day: "Day6" }
];

const visibleSections = sections.filter(
  (item) => formData[item.key] || formData[item.day]
);

const isLastVisible = (key) => {
  if (visibleSections.length === 0) return false;
  return visibleSections[visibleSections.length - 1].key === key;
};

const getSequenceNumber = (key) => {
  const index = visibleSections.findIndex((item) => item.key === key);
  if (index === -1) return null;
  return String(index + 1).padStart(2, "0");
};



  return (
    <div className="bg-[#e5e5e5] min-h-screen flex flex-col items-center py-6 print:bg-white print:p-0">
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display&family=Montserrat&display=swap');
          @page { size: A4; margin: 0; }
          body { margin: 0; padding: 0; }
          .a4-container { width: 210mm; height: 297mm; background: white; display: block; margin: 0 auto; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); position: relative; }
          @media screen { .a4-container { transform: scale(0.98); transform-origin: top center; margin-bottom: 20px; } }
          @media print { .a4-container { transform: scale(1); page-break-after: always; break-after: page; margin: 0; box-shadow: none !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } }
          .playfair { font-family: 'Playfair Display', serif; }
          .montserrat { font-family: 'Montserrat', sans-serif; }
        `,
        }}
      />

      {/* Page 1 */}
      <div className="a4-container overflow-hidden bg-white">
        <div 
          className="absolute inset-0 z-0 cursor-pointer flex flex-col items-center justify-center bg-gray-100"
          onClick={() => openFilePicker("page1_bg")}
        >
          {images.page1_bg ? (
            <>
              <img
                src={images.page1_bg}
                alt="Background"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30"></div>
            </>
          ) : (
            <div className="flex flex-col items-center text-gray-400">
               <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="16" height="13" rx="2" />
                  <circle cx="6.5" cy="8.5" r="1.5" />
                  <path d="M2 13L6 9L11 14L14 11L18 15" />
                  <circle cx="17" cy="17" r="6" fill="white" />
                  <path d="M17 14V20M14 17H20" />
               </svg>
               <span className="mt-2 font-sans">Click to upload Background (WebP)</span>
            </div>
          )}
          
          <input
            type="file"
            accept="image/webp"
            ref={(el) => (fileInputRefs.current["page1_bg"] = el)}
            onChange={(e) => handleImageUpload(e, "page1_bg")}
            className="hidden"
          />
        </div>

        <div className="relative z-10 h-full w-full flex flex-col items-center pointer-events-none">
          
          <div className="mt-36">
            <img 
              src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public" 
              alt="logo" 
              className="h-32 object-contain brightness-0 invert" 
            />
          </div>

          <div className="mt-80 w-full px-24 text-white pointer-events-auto">
           
            <input
                type="text"
                placeholder="Explore"
                value={formData.Explore}
                onChange={(e) => handleChange("Explore", e.target.value)}
                onFocus={() => setActiveField("Explore")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="playfair italic text-4xl font-light text-left ml-28 
                bg-transparent border border-transparent focus:border-white 
                outline-none duration-300 placeholder:text-gray-300"
            />
            {activeField === "Explore" && (
                <p className="text-xs text-gray-200 text-center">
                {(formData.Explore || "").length}/20
                </p>
            )}

            <input
                type="text"
                placeholder="Destination"
                value={formData.Rajasthan}
                onChange={(e) => handleChange("Rajasthan", e.target.value)}
                onFocus={() => setActiveField("Rajasthan")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="playfair text-4xl font-light mt-4 text-center w-full 
                bg-transparent border border-transparent focus:border-white 
                outline-none duration-300 placeholder:text-gray-300"
            />
            {activeField === "Rajasthan" && (
                <p className="text-xs text-gray-200 text-center">
                {(formData.Rajasthan || "").length}/20
                </p>
            )}

            <input
                type="text"
                placeholder="with Zorba Stays"
                value={formData.subtitle}
                onChange={(e) => handleChange("subtitle", e.target.value)}
                onFocus={() => setActiveField("subtitle")}
                onBlur={() => setActiveField(null)}
                maxLength={30}
                className="playfair italic text-4xl font-light mt-4 text-right mr-10 w-full 
                bg-transparent border border-transparent focus:border-white 
                outline-none duration-300 placeholder:text-gray-300"
            />
            {activeField === "subtitle" && (
                <p className="text-xs text-gray-200 text-right mr-10">
                {(formData.subtitle || "").length}/30
                </p>
            )}

            </div>

          <div className="absolute bottom-20 text-white w-full text-center">
            <p className="montserrat tracking-[0.5em] text-sm font-medium">
              TRAVEL ITINERARY
            </p>
          </div>

        </div>
      </div>

       {/* page 2 */}
        <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-12 pt-16">
        
        <div className="mb-20 flex items-center gap-4 w-full justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                alt="Zorba Logo"
                className="w-8 h-5 brightness-0"
            />
            </div>
        </div>

        <div className="w-full max-w-2xl flex flex-col">
            
                <input
                  type="text"
                  placeholder="Destination Name"
                  value={formData.City}
                  onChange={(e) => handleChange("City", e.target.value)}
                  onFocus={() => setActiveField("City")}
                  onBlur={() => setActiveField(null)}
                  maxLength={30}
                  className="text-[12px] tracking-[0.2em] mb-4 uppercase
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "City" && (
                  <p className="text-xs text-gray-500 ">
                    {(formData.City || "").length}/30
                  </p>
                )}

            <h1 className="playfair italic text-[50px] leading-[1.1] mb-16">
            <input
                  type="text"
                  placeholder="About the"
                  value={formData.Destination}
                  onChange={(e) => handleChange("Destination", e.target.value)}
                  onFocus={() => setActiveField("Destination")}
                  onBlur={() => setActiveField(null)}
                  maxLength={30}
                  className="not-italic block ml-5
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Destination" && (
                  <p className="text-xs text-gray-500 not-italic ml-5">
                    {(formData.Destination || "").length}/30
                  </p>
                )}

              <input
                  type="text"
                  placeholder="Destination"
                  value={formData.Destination2}
                  onChange={(e) => handleChange("Destination2", e.target.value)}
                  onFocus={() => setActiveField("Destination2")}
                  onBlur={() => setActiveField(null)}
                  maxLength={30}
                  className="ml-24 block italic playfair
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Destination2" && (
                  <p className="text-xs text-gray-500 not-italic ml-24">
                    {(formData.Destination2 || "").length}/30
                  </p>
                )}  
            </h1>

            <div className="flex justify-end">
            <div className="max-w-md w-full">

                <textarea
                  value={formData.aboutPara1 || ""}
                  placeholder="Start..."
                  onChange={(e) => handleChange("aboutPara1", e.target.value)}
                  onFocus={() => setActiveField("aboutPara1")}
                  onBlur={() => setActiveField(null)}
                  maxLength={750}
                  rows={13}
                  className="montserrat text-[13px] leading-[1.8] tracking-wider text-justify w-full
                  bg-transparent border border-transparent p-2
                  focus:border-black outline-none resize-none"
                />

                {activeField === "aboutPara1" && (
                <p className="text-xs text-gray-500">
                    {(formData.aboutPara1 || "").length}/750
                </p>
                )}

                <textarea
                value={formData.aboutPara2 || ""}
                placeholder="Continue..."
                onChange={(e) => handleChange("aboutPara2", e.target.value)}
                onFocus={() => setActiveField("aboutPara2")}
                onBlur={() => setActiveField(null)}
                maxLength={450}
                rows={8}
                className="montserrat text-[13px] leading-[1.8] tracking-wider text-justify w-full mt-4
                bg-transparent border border-transparent p-2
                focus:border-black outline-none resize-none"
                />

                {activeField === "aboutPara2" && (
                <p className="text-xs text-gray-500">
                    {(formData.aboutPara2 || "").length}/450
                </p>
                )}

            </div>
            </div>

        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            2
        </div>
        </div>

       {/* page 3 */}
       {/* <div className="a4-container relative overflow-hidden bg-white print:shadow-none font-serif">
        <div className="h-full w-full flex flex-col items-start px-20 py-16 text-[#1a2b3c]">
            
            <div className="mb-8 flex items-center gap-4 w-full justify-center">
                <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
                  <img
                    src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                    alt="Logo"
                    className='w-8 h-5 brightness-0'
                  />
                </div>
            </div>

            <div className="mb-16">
            <input
                  type="text"
                  placeholder="Destination Name"
                  value={formData.Citys}
                  onChange={(e) => handleChange("Citys", e.target.value)}
                  onFocus={() => setActiveField("Citys")}
                  onBlur={() => setActiveField(null)}
                  maxLength={30}
                  className="montserrat text-[12px] tracking-[0.2em] uppercase w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Citys" && (
                  <p className="text-xs text-gray-500 ">
                    {(formData.Citys || "").length}/30
                  </p>
                )}
            
            <h1 className="text-5xl font-light leading-tight">Vacation</h1>
            <h2 className="text-5xl font-light italic ml-36 -mt-2 -mb-7">Overview</h2>
            </div>

            <div className="ml-40 flex flex-col">

            <div className="relative pl-12 pb-14">  
                
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                01
                </span>

                <input
                  type="text"
                  placeholder="Arrival"
                  value={formData.Arrival}
                  onChange={(e) => handleChange("Arrival", e.target.value)}
                  onFocus={() => setActiveField("Arrival")}
                  onBlur={() => setActiveField(null)}
                  maxLength={25}
                  className="text-[30px] font-light leading-tight w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Arrival" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Arrival || "").length}/25
                  </p>
                )}
                
                <input
                  type="text"
                  placeholder="Day 1"
                  value={formData.Day1}
                  onChange={(e) => handleChange("Day1", e.target.value)}
                  onFocus={() => setActiveField("Day1")}
                  onBlur={() => setActiveField(null)}
                  maxLength={15}
                  className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Day1" && (
                  <p className="text-xs text-gray-500">
                    {(formData.Day1 || "").length}/15
                  </p>
                )}
            </div>

            <div className="relative pl-12 pb-14">
                
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                    02
                </span>

                <input
                  type="text"
                  placeholder="Destination 1 – Destination 2"
                  value={formData.JaipurJodhpur}
                  onChange={(e) => handleChange("JaipurJodhpur", e.target.value)}
                  onFocus={() => setActiveField("JaipurJodhpur")}
                  onBlur={() => setActiveField(null)}
                  maxLength={25}
                  className="text-[30px] font-light leading-tight w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "JaipurJodhpur" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.JaipurJodhpur || "").length}/25
                  </p>
                )}
                
                <input
                  type="text"
                  placeholder="Day 2 - Day 4"
                  value={formData.Day2}
                  onChange={(e) => handleChange("Day2", e.target.value)}
                  onFocus={() => setActiveField("Day2")}
                  onBlur={() => setActiveField(null)}
                  maxLength={15}
                  className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Day2" && (
                  <p className="text-xs text-gray-500">
                    {(formData.Day2 || "").length}/15
                  </p>
                )}
            </div>

            <div className="relative pl-12 pb-14">
                
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                    03
                </span>

                <input
                  type="text"
                  placeholder="Destination 3 – Destination 4"
                  value={formData.JaisalmerUdaipur}
                  onChange={(e) => handleChange("JaisalmerUdaipur", e.target.value)}
                  onFocus={() => setActiveField("JaisalmerUdaipur")}
                  onBlur={() => setActiveField(null)}
                  maxLength={25}
                  className="text-[30px] font-light leading-tight w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "JaisalmerUdaipur" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.JaisalmerUdaipur || "").length}/25
                  </p>
                )}
                
                <input
                  type="text"
                  placeholder="Day 5 - Day 8"
                  value={formData.Day3}
                  onChange={(e) => handleChange("Day3", e.target.value)}
                  onFocus={() => setActiveField("Day3")}
                  onBlur={() => setActiveField(null)}
                  maxLength={15}
                  className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Day3" && (
                  <p className="text-xs text-gray-500">
                    {(formData.Day3 || "").length}/15
                  </p>
                )}
            </div>

            <div className="relative pl-12 pb-14">

              <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                04
                </span>

                <input
                  type="text"
                  placeholder="Destination 5 - Destination 6"
                  value={formData.Departure1}
                  onChange={(e) => handleChange("Departure1", e.target.value)}
                  onFocus={() => setActiveField("Departure1")}
                  onBlur={() => setActiveField(null)}
                  maxLength={25}
                  className="text-[30px] font-light leading-tight w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Departure1" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Departure1 || "").length}/25
                  </p>
                )}
                
                <input
                  type="text"
                  placeholder="Day 9 -Day 10"
                  value={formData.Day4}
                  onChange={(e) => handleChange("Day4", e.target.value)}
                  onFocus={() => setActiveField("Day4")}
                  onBlur={() => setActiveField(null)}
                  maxLength={15}
                  className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Day4" && (
                  <p className="text-xs text-gray-500">
                    {(formData.Day4 || "").length}/15
                  </p>
                )}
            </div>

            <div className="relative pl-12 pb-14">

              <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                05
                </span>

                <input
                  type="text"
                  placeholder="Destination 7 - Destination 8"
                  value={formData.Departure2}
                  onChange={(e) => handleChange("Departure2", e.target.value)}
                  onFocus={() => setActiveField("Departure2")}
                  onBlur={() => setActiveField(null)}
                  maxLength={25}
                  className="text-[30px] font-light leading-tight w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Departure2" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Departure2 || "").length}/25
                  </p>
                )}
                
                <input
                  type="text"
                  placeholder="Day 11 - Day 12"
                  value={formData.Day5}
                  onChange={(e) => handleChange("Day5", e.target.value)}
                  onFocus={() => setActiveField("Day5")}
                  onBlur={() => setActiveField(null)}
                  maxLength={15}
                  className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Day5" && (
                  <p className="text-xs text-gray-500">
                    {(formData.Day5 || "").length}/15
                  </p>
                )}
            </div>

            <div className="relative pl-12">

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                06
                </span>

                <input
                  type="text"
                  placeholder="Departure"
                  value={formData.Departure}
                  onChange={(e) => handleChange("Departure", e.target.value)}
                  onFocus={() => setActiveField("Departure")}
                  onBlur={() => setActiveField(null)}
                  maxLength={25}
                  className="text-[30px] font-light leading-tight w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Departure" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Departure || "").length}/25
                  </p>
                )}
                
                <input
                  type="text"
                  placeholder="Day 13"
                  value={formData.Day6}
                  onChange={(e) => handleChange("Day6", e.target.value)}
                  onFocus={() => setActiveField("Day6")}
                  onBlur={() => setActiveField(null)}
                  maxLength={15}
                  className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Day6" && (
                  <p className="text-xs text-gray-500">
                    {(formData.Day6 || "").length}/15
                  </p>
                )}
            </div>

            </div>

            <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">3</div>
        </div>
        </div> */}

        {/* <div className="a4-container relative overflow-hidden bg-white print:shadow-none font-serif">
        <div className="h-full w-full flex flex-col items-start px-20 py-16 text-[#1a2b3c]">

          <div className="mb-8 flex items-center gap-4 w-full justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
              <img
                src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                alt="Logo"
                className='w-8 h-5 brightness-0'
              />
            </div>
          </div>

          <div className="mb-16">
            <input
              type="text"
              placeholder="Destination Name"
              value={formData.Citys}
              onChange={(e) => handleChange("Citys", e.target.value)}
              onFocus={() => setActiveField("Citys")}
              onBlur={() => setActiveField(null)}
              maxLength={30}
              className="montserrat text-[12px] tracking-[0.2em] uppercase w-full bg-transparent border border-transparent focus:border-black outline-none duration-300 focus:ring-0"
            />

            {activeField === "Citys" && (
              <p className="text-xs text-gray-500 ">
                {(formData.Citys || "").length}/30
              </p>
            )}

            <h1 className="text-5xl font-light leading-tight">Vacation</h1>
            <h2 className="text-5xl font-light italic ml-36 -mt-2 -mb-7">Overview</h2>
          </div>

          <div className="ml-40 flex flex-col">

            <div className={`relative pl-12 pb-14 ${!formData.Arrival && !formData.Day1 ? "print:hidden" : ""}`}>
              <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">01</span>

              <input
                type="text"
                placeholder="Arrival"
                value={formData.Arrival}
                onChange={(e) => handleChange("Arrival", e.target.value)}
                onFocus={() => setActiveField("Arrival")}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />

              <input
                type="text"
                placeholder="Day 1"
                value={formData.Day1}
                onChange={(e) => handleChange("Day1", e.target.value)}
                onFocus={() => setActiveField("Day1")}
                onBlur={() => setActiveField(null)}
                maxLength={15}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.JaipurJodhpur && !formData.Day2 ? "print:hidden" : ""}`}>
              <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">02</span>

              <input
                type="text"
                placeholder="Destination 1 – Destination 2"
                value={formData.JaipurJodhpur}
                onChange={(e) => handleChange("JaipurJodhpur", e.target.value)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />

              <input
                type="text"
                placeholder="Day 2 - Day 4"
                value={formData.Day2}
                onChange={(e) => handleChange("Day2", e.target.value)}
                maxLength={15}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.JaisalmerUdaipur && !formData.Day3 ? "print:hidden" : ""}`}>
              <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">03</span>

              <input
                type="text"
                placeholder="Destination 3 – Destination 4"
                value={formData.JaisalmerUdaipur}
                onChange={(e) => handleChange("JaisalmerUdaipur", e.target.value)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />

              <input
                type="text"
                placeholder="Day 5 - Day 8"
                value={formData.Day3}
                onChange={(e) => handleChange("Day3", e.target.value)}
                maxLength={15}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.Departure1 && !formData.Day4 ? "print:hidden" : ""}`}>
              <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">04</span>

              <input
                type="text"
                placeholder="Destination 5 - Destination 6"
                value={formData.Departure1}
                onChange={(e) => handleChange("Departure1", e.target.value)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />

              <input
                type="text"
                placeholder="Day 9 - Day 10"
                value={formData.Day4}
                onChange={(e) => handleChange("Day4", e.target.value)}
                maxLength={15}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.Departure2 && !formData.Day5 ? "print:hidden" : ""}`}>
              <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">05</span>

              <input
                type="text"
                placeholder="Destination 7 - Destination 8"
                value={formData.Departure2}
                onChange={(e) => handleChange("Departure2", e.target.value)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />

              <input
                type="text"
                placeholder="Day 11 - Day 12"
                value={formData.Day5}
                onChange={(e) => handleChange("Day5", e.target.value)}
                maxLength={15}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />
            </div>

            <div className={`relative pl-12 ${!formData.Departure && !formData.Day6 ? "print:hidden" : ""}`}>
              <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">06</span>

              <input
                type="text"
                placeholder="Departure"
                value={formData.Departure}
                onChange={(e) => handleChange("Departure", e.target.value)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />

              <input
                type="text"
                placeholder="Day 13"
                value={formData.Day6}
                onChange={(e) => handleChange("Day6", e.target.value)}
                maxLength={15}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none print:border-none"
              />
            </div>

          </div>

          <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            3
          </div>

        </div>
        </div> */}

        <div className="a4-container relative overflow-hidden bg-white print:shadow-none font-serif">
        <div className="h-full w-full flex flex-col items-start px-20 py-16 text-[#1a2b3c]">

          <div className="mb-8 flex items-center gap-4 w-full justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
              <img
                src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                alt="Logo"
                className="w-8 h-5 brightness-0"
              />
            </div>
          </div>

          <div className="mb-16">
            {/* <input
              type="text"
              placeholder="Destination Name"
              value={formData.Citys}
              onChange={(e) => handleChange("Citys", e.target.value)}
              maxLength={30}
              className="montserrat text-[12px] tracking-[0.2em] uppercase w-full bg-transparent border border-transparent focus:border-black outline-none"
            /> */}
            <input
                  type="text"
                  placeholder="Destination Name"
                  value={formData.Citys}
                  onChange={(e) => handleChange("Citys", e.target.value)}
                  onFocus={() => setActiveField("Citys")}
                  onBlur={() => setActiveField(null)}
                  maxLength={30}
                  className="montserrat text-[12px] tracking-[0.2em] uppercase w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Citys" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Citys || "").length}/30
                  </p>
                )}

            <h1 className="text-5xl font-light leading-tight">Vacation</h1>
            <h2 className="text-5xl font-light italic ml-36 -mt-2 -mb-7">
              Overview
            </h2>
          </div>

          <div className="ml-40 flex flex-col">

            <div className={`relative pl-12 pb-14 ${!formData.Arrival && !formData.Day1 ? "print:hidden" : ""}`}>
              
              {!isLastVisible("Arrival") && (
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              )}

              {getSequenceNumber("Arrival") && (
                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                  {getSequenceNumber("Arrival")}
                </span>
              )}

              <input
                type="text"
                placeholder="Arrival"
                value={formData.Arrival}
                onChange={(e) => handleChange("Arrival", e.target.value)}
                onFocus={() => setActiveField("Arrival")}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Arrival" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Arrival || "").length}/25
                  </p>
                )}

              <input
                type="text"
                placeholder="Day 1"
                value={formData.Day1}
                onChange={(e) => handleChange("Day1", e.target.value)}
                onFocus={() => setActiveField("Day1")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Day1" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Day1 || "").length}/20
                  </p>
              )}
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.JaipurJodhpur && !formData.Day2 ? "print:hidden" : ""}`}>

              {!isLastVisible("JaipurJodhpur") && (
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              )}

              {getSequenceNumber("JaipurJodhpur") && (
                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                  {getSequenceNumber("JaipurJodhpur")}
                </span>
              )}

              <input
                type="text"
                placeholder="Destination 1 – Destination 2"
                value={formData.JaipurJodhpur}
                onChange={(e) => handleChange("JaipurJodhpur", e.target.value)}
                onFocus={() => setActiveField("JaipurJodhpur")}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "JaipurJodhpur" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.JaipurJodhpur || "").length}/25
                  </p>
              )}

              <input
                type="text"
                placeholder="Day 2 - Day 4"
                value={formData.Day2}
                onChange={(e) => handleChange("Day2", e.target.value)}
                onFocus={() => setActiveField("Day2")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Day2" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Day2 || "").length}/20
                  </p>
              )}
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.JaisalmerUdaipur && !formData.Day3 ? "print:hidden" : ""}`}>

              {!isLastVisible("JaisalmerUdaipur") && (
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              )}

              {getSequenceNumber("JaisalmerUdaipur") && (
                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                  {getSequenceNumber("JaisalmerUdaipur")}
                </span>
              )}

              <input
                type="text"
                placeholder="Destination 3 – Destination 4"
                value={formData.JaisalmerUdaipur}
                onChange={(e) => handleChange("JaisalmerUdaipur", e.target.value)}
                onFocus={() => setActiveField("JaisalmerUdaipur")}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "JaisalmerUdaipur" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.JaisalmerUdaipur || "").length}/25
                  </p>
              )}

              <input
                type="text"
                placeholder="Day 5 - Day 8"
                value={formData.Day3}
                onChange={(e) => handleChange("Day3", e.target.value)}
                onFocus={() => setActiveField("Day3")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Day3" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Day3 || "").length}/20
                  </p>
              )}
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.Departure1 && !formData.Day4 ? "print:hidden" : ""}`}>

              {!isLastVisible("Departure1") && (
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              )}

              {getSequenceNumber("Departure1") && (
                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                  {getSequenceNumber("Departure1")}
                </span>
              )}

              <input
                type="text"
                placeholder="Destination 5 - Destination 6"
                value={formData.Departure1}
                onChange={(e) => handleChange("Departure1", e.target.value)}
                onFocus={() => setActiveField("Departure1")}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Departure1" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Departure1 || "").length}/25
                  </p>
              )}

              <input
                type="text"
                placeholder="Day 9 - Day 10"
                value={formData.Day4}
                onChange={(e) => handleChange("Day4", e.target.value)}
                onFocus={() => setActiveField("Day4")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Day4" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Day4 || "").length}/20
                  </p>
              )}
            </div>

            <div className={`relative pl-12 pb-14 ${!formData.Departure2 && !formData.Day5 ? "print:hidden" : ""}`}>

              {!isLastVisible("Departure2") && (
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              )}

              {getSequenceNumber("Departure2") && (
                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                  {getSequenceNumber("Departure2")}
                </span>
              )}

              <input
                type="text"
                placeholder="Destination 7 - Destination 8"
                value={formData.Departure2}
                onChange={(e) => handleChange("Departure2", e.target.value)}
                onFocus={() => setActiveField("Departure2")}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Departure2" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Departure2 || "").length}/25
                  </p>
              )}

              <input
                type="text"
                placeholder="Day 11 - Day 12"
                value={formData.Day5}
                onChange={(e) => handleChange("Day5", e.target.value)}
                onFocus={() => setActiveField("Day5")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Day5" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Day5 || "").length}/20
                  </p>
              )}
            </div>

            <div className={`relative pl-12 ${!formData.Departure && !formData.Day6 ? "print:hidden" : ""}`}>

              {!isLastVisible("Departure") && (
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>
              )}

              {getSequenceNumber("Departure") && (
                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                  {getSequenceNumber("Departure")}
                </span>
              )}

              <input
                type="text"
                placeholder="Departure"
                value={formData.Departure}
                onChange={(e) => handleChange("Departure", e.target.value)}
                onFocus={() => setActiveField("Departure")}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                className="text-[30px] font-light w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Departure" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Departure || "").length}/25
                  </p>
              )}

              <input
                type="text"
                placeholder="Day 13"
                value={formData.Day6}
                onChange={(e) => handleChange("Day6", e.target.value)}
                onFocus={() => setActiveField("Day6")}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                className="text-[10px] tracking-[0.2em] uppercase mt-2 w-full bg-transparent border border-transparent focus:border-black outline-none"
              />
              {activeField === "Day6" && (
                  <p className="text-xs text-gray-500 text-right">
                    {(formData.Day6 || "").length}/20
                  </p>
              )}
            </div>

          </div>

          <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            3
          </div>

        </div>
      </div>

      {/* page 4 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-12 pt-16">

        <div className="mb-10 flex items-center gap-4 w-full justify-center">
          <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
              src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
              alt="Vacation"
              className="w-8 h-5 brightness-0"
            />
          </div>
        </div>

        <div className="mb-12 ml-12">
          <input
                  type="text"
                  placeholder="Destination Name"
                  value={formData.Citys2}
                  onChange={(e) => handleChange("Citys2", e.target.value)}
                  onFocus={() => setActiveField("Citys2")}
                  onBlur={() => setActiveField(null)}
                  maxLength={30}
                  className="montserrat text-[12px] tracking-[0.2em] uppercase w-full
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "Citys2" && (
                  <p className="text-xs text-gray-500 ">
                    {(formData.Citys2 || "").length}/30
                  </p>
                )}
          <h1 className="text-5xl playfair text-slate-800 leading-tight">
            Vacation
          </h1>
          <h2 className="text-5xl playfair italic text-slate-700 ml-32">
            Highlights
          </h2>
        </div>

        <div className="flex flex-col gap-8 mt-4 w-full max-w-2xl mx-auto ml-32">

          <div className="flex items-start gap-8">
            <div className="w-24 text-right">
              <input
                  type="text"
                  placeholder="Title"
                  value={formData.HERITAGE}
                  onChange={(e) => handleChange("HERITAGE", e.target.value)}
                  onFocus={() => setActiveField("HERITAGE")}
                  onBlur={() => setActiveField(null)}
                  maxLength={12}
                  className="text-[12px] tracking-[0.2em] w-[125px] uppercase
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "HERITAGE" && (
                  <p className="text-xs text-gray-500 ">
                    {(formData.HERITAGE || "").length}/12
                  </p>
                )}
            </div>
            <div className="flex-1 max-w-[450px] h-52 border-2 border-gray-300 cursor-pointer overflow-hidden"
              onClick={() => openFilePicker("page4_img1")}>
            {images.page4_img1 ? (
            <img
              src={images.page4_img1}
              alt="Background"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col mt-14 items-center text-gray-500">
               <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="16" height="13" rx="2" />
                  <circle cx="6.5" cy="8.5" r="1.5" />
                  <path d="M2 13L6 9L11 14L14 11L18 15" />
                  <circle cx="17" cy="17" r="6" fill="white" />
                  <path d="M17 14V20M14 17H20" />
               </svg>
               <span className="mt-2 font-sans">upload only WebP</span>
            </div>
          )}
          
          <input
            type="file"
            accept="image/webp"
            ref={(el) => (fileInputRefs.current["page4_img1"] = el)}
            onChange={(e) => handleImageUpload(e, "page4_img1")}
            className="hidden"
          />
            </div>
          </div>

          <div className="flex items-start gap-8">
            <div className="w-24 text-right">
              <input
                  type="text"
                  placeholder="Title"
                  value={formData.FORTS}
                  onChange={(e) => handleChange("FORTS", e.target.value)}
                  onFocus={() => setActiveField("FORTS")}
                  onBlur={() => setActiveField(null)}
                  maxLength={12}
                  className="text-[12px] tracking-[0.2em] w-[125px] uppercase
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "FORTS" && (
                  <p className="text-xs text-gray-500 ">
                    {(formData.FORTS || "").length}/12
                  </p>
                )}
            </div>
            <div className="flex-1 max-w-[450px] h-52 border-2 border-gray-300 cursor-pointer overflow-hidden"
              onClick={() => openFilePicker("page4_img2")}>
              {images.page4_img2 ? (
              <img
                src={images.page4_img2}
                alt="Background"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col mt-14 items-center text-gray-500">
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="4" width="16" height="13" rx="2" />
                    <circle cx="6.5" cy="8.5" r="1.5" />
                    <path d="M2 13L6 9L11 14L14 11L18 15" />
                    <circle cx="17" cy="17" r="6" fill="white" />
                    <path d="M17 14V20M14 17H20" />
                </svg>
                <span className="mt-2 font-sans">upload only WebP</span>
              </div>
            )}
            
            <input
              type="file"
              accept="image/webp"
              ref={(el) => (fileInputRefs.current["page4_img2"] = el)}
              onChange={(e) => handleImageUpload(e, "page4_img2")}
              className="hidden"
            />
            </div>
          </div>

          <div className="flex items-start gap-8">
            <div className="w-24 text-right">
              <input
                  type="text"
                  placeholder="Title"
                  value={formData.CULTURE}
                  onChange={(e) => handleChange("CULTURE", e.target.value)}
                  onFocus={() => setActiveField("CULTURE")}
                  onBlur={() => setActiveField(null)}
                  maxLength={12}
                  className="text-[12px] tracking-[0.2em] w-[125px] uppercase
                   bg-transparent border border-transparent 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "CULTURE" && (
                  <p className="text-xs text-gray-500 ">
                    {(formData.CULTURE || "").length}/12
                  </p>
                )}
            </div>
            <div className="flex-1 max-w-[450px] h-52 border-2 border-gray-300 cursor-pointer overflow-hidden"
              onClick={() => openFilePicker("page4_img3")}>
            {images.page4_img3 ? (
            <img
              src={images.page4_img3}
              alt="Background"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col mt-14 items-center text-gray-500">
               <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="16" height="13" rx="2" />
                  <circle cx="6.5" cy="8.5" r="1.5" />
                  <path d="M2 13L6 9L11 14L14 11L18 15" />
                  <circle cx="17" cy="17" r="6" fill="white" />
                  <path d="M17 14V20M14 17H20" />
               </svg>
               <span className="mt-2 font-sans">upload only WebP</span>
            </div>
          )}
          
          <input
            type="file"
            accept="image/webp"
            ref={(el) => (fileInputRefs.current["page4_img3"] = el)}
            onChange={(e) => handleImageUpload(e, "page4_img3")}
            className="hidden"
          />
            </div>
          </div>

        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
          4
        </div>

      </div>

      {/* page 5 */}
      {pages.map((day, index) => {
      const pageKey = `page${index}`;
      const currentPageNumber = 5 + index;

      return (
        <div key={index} className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
          
          <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
              <img
                src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                alt="Logo Icon"
                className="w-8 h-5 brightness-0"
              />
            </div>
          </div>

          <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
              <span className="text-[12px] tracking-[0.2em] uppercase">
                ITINERARY
              </span>
              <span className="text-[12px] tracking-[0.2em] uppercase">
                DAY {String(day).padStart(2, "0")}
              </span>
            </div>

            <div className="ml-24">
              <input
                value={formData[`${pageKey}_title1`] || ""}
                onChange={(e) => handleChange(`${pageKey}_title1`, e.target.value)}
                onFocus={() => setActiveField(`${pageKey}_title1`)}
                onBlur={() => setActiveField(null)}
                maxLength={20}
                placeholder="Arrival at"
                className="playfair text-4xl leading-tight w-full bg-transparent border border-transparent focus:border-black outline-none"
              />

              {activeField === `${pageKey}_title1` && (
                <p className="text-xs text-gray-500 ml-5">
                  {(formData[`${pageKey}_title1`] || "").length}/20
                </p>
              )}

              <input
                value={formData[`${pageKey}_title2`] || ""}
                onChange={(e) => handleChange(`${pageKey}_title2`, e.target.value)}
                onFocus={() => setActiveField(`${pageKey}_title2`)}
                onBlur={() => setActiveField(null)}
                maxLength={25}
                placeholder="Location"
                className="playfair italic text-4xl ml-32 -mt-2 w-[450px] bg-transparent border border-transparent focus:border-black outline-none"
              />

              {activeField === `${pageKey}_title2` && (
                <p className="text-xs text-gray-500 ml-32">
                  {(formData[`${pageKey}_title2`] || "").length}/25
                </p>
              )}
            </div>
          </div>

          <div className="w-full flex flex-col mb-5">
            <div className="w-full">

              <textarea
                value={formData[`${pageKey}_para1`] || ""}
                placeholder="Start Writing..."
                onChange={(e) => handleChange(`${pageKey}_para1`, e.target.value)}
                onFocus={() => setActiveField(`${pageKey}_para1`)}
                onBlur={() => setActiveField(null)}
                maxLength={600}
                rows={8}
                className="w-full montserrat text-[13px] leading-[1.8] tracking-widest 
                bg-transparent border border-transparent p-2
                focus:border-black outline-none resize-none"
              />

              {activeField === `${pageKey}_para1` && (
                <p className="text-xs text-gray-500 w-full text-right">
                  {(formData[`${pageKey}_para1`] || "").length}/600
                </p>
              )}

              <input
                value={formData[`${pageKey}_para2`] || ""}
                placeholder="Continue..."
                onChange={(e) => handleChange(`${pageKey}_para2`, e.target.value)}
                onFocus={() => setActiveField(`${pageKey}_para2`)}
                onBlur={() => setActiveField(null)}
                maxLength={75}
                className="w-full montserrat text-[13px] leading-[1.8] tracking-widest 
                bg-transparent border border-transparent p-1 mt-3
                focus:border-black outline-none"
              />

              {activeField === `${pageKey}_para2` && (
                <p className="text-xs text-gray-500 w-full text-right">
                  {(formData[`${pageKey}_para2`] || "").length}/75
                </p>
              )}

            </div>
          </div>

          <div
            className="w-full h-[370px] -ml-16 border-2 border-gray-300 cursor-pointer overflow-hidden mt-20"
            onClick={() => openFilePicker(`${pageKey}_img`)}
          >
            {images[`${pageKey}_img`] ? (
              <img
                src={images[`${pageKey}_img`]}
                alt="uploaded"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col mt-36 items-center text-gray-500">
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="16" height="13" rx="2" />
                  <circle cx="6.5" cy="8.5" r="1.5" />
                  <path d="M2 13L6 9L11 14L14 11L18 15" />
                  <circle cx="17" cy="17" r="6" fill="white" />
                  <path d="M17 14V20M14 17H20" />
                </svg>
                <span className="mt-2 font-sans">upload only WebP</span>
              </div>
            )}

            <input
              type="file"
              accept="image/webp"
              ref={(el) => (fileInputRefs.current[`${pageKey}_img`] = el)}
              onChange={(e) => handleImageUpload(e, `${pageKey}_img`)}
              className="hidden"
            />
          </div>

          <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            {currentPageNumber}
          </div>
        </div>
      );
      })}

    <button
      onClick={addPage}
      className="bg-black mb-5 h-10 w-24 rounded-xl text-white text-sm font-medium print:hidden"
    >
      + Add Page
    </button>

    {/* Page 6 */}
    {chunkArray(recommendationCities, 2).map((cityPair, pageIndex) => {
      const currentPageNumber = 4 + pages.length + (pageIndex + 1);

      return (
        <div key={`rec_page_${pageIndex}`} className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16 mb-10">
      
      <div className="mb-14 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
          <img
            src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
            alt="Logo Icon"
            className="w-8 h-5 brightness-0"
          />
        </div>
      </div>

      <div className="w-full mb-12">
        <span className="montserrat text-[12px] tracking-[0.2em] uppercase block mb-4 ml-2">
          ITINERARY DETAILS
        </span>
        <h1 className="playfair text-5xl leading-tight ml-4">
          Stay Recommendation
        </h1>
      </div>

      <div className="w-full flex flex-col gap-14">
        {cityPair.map((city, cityIndex) => {
          const cityKey = `city_data_${pageIndex}_${cityIndex}`;
          return (
            <div key={city.id}>
              <input
                type="text"
                placeholder="CITY NAME"
                value={formData[cityKey] || ""}
                onChange={(e) => handleChange(cityKey, e.target.value)}
                onFocus={() => setActiveField(cityKey)}
                onBlur={() => setActiveField(null)}
                maxLength={30}
                className="montserrat text-[13px] tracking-[0.1em] font-bold ml-2 uppercase w-[50%] bg-transparent border border-transparent focus:border-black outline-none duration-300 focus:ring-0"
              />
              {activeField === cityKey && (
                <p className="text-xs text-gray-500 ml-2">
                  {(formData[cityKey] || "").length}/30
                </p>
              )}

              <div className="grid grid-cols-3 gap-6 mt-3">
                {[1, 2, 3].map((hotelNum) => {
                  const hNameId = `${cityKey}_hName${hotelNum}`;
                  const hCatId = `${cityKey}_hCat${hotelNum}`;
                  const imgId = `${cityKey}_img${hotelNum}`;

                  return (
                    <div key={hotelNum}>
                      <div 
                        className="h-60 w-full mb-4 border-2 border-gray-300 cursor-pointer overflow-hidden flex items-center justify-center"
                        onClick={() => openFilePicker(imgId)}
                      >
                        {images[imgId] ? (
                          <img src={images[imgId]} className="w-full h-full object-cover" alt="hotel" />
                        ) : (
                          <div className="flex flex-col items-center text-gray-500">
                            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <rect x="2" y="4" width="16" height="13" rx="2" />
                              <circle cx="6.5" cy="8.5" r="1.5" />
                              <path d="M2 13L6 9L11 14L14 11L18 15" />
                              <circle cx="17" cy="17" r="6" fill="white" />
                              <path d="M17 14V20M14 17H20" />
                            </svg>
                            <span className="mt-2 font-sans">upload only WebP</span>
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/webp"
                          ref={(el) => (fileInputRefs.current[imgId] = el)}
                          onChange={(e) => handleImageUpload(e, imgId)}
                          className="hidden"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <input
                          type="text"
                          placeholder="HOTEL NAME"
                          value={formData[hNameId] || ""}
                          onChange={(e) => handleChange(hNameId, e.target.value)}
                          onFocus={() => setActiveField(hNameId)}
                          onBlur={() => setActiveField(null)}
                          maxLength={25}
                          className="montserrat text-[12px] font-bold uppercase w-full bg-transparent border border-transparent focus:border-black outline-none duration-300 focus:ring-0"
                        />
                        {activeField === hNameId && (
                          <p className="text-xs text-gray-500 text-right m-0">{(formData[hNameId] || "").length}/25</p>
                        )}

                        <input
                          type="text"
                          placeholder="CATEGORY"
                          value={formData[hCatId] || ""}
                          onChange={(e) => handleChange(hCatId, e.target.value)}
                          onFocus={() => setActiveField(hCatId)}
                          onBlur={() => setActiveField(null)}
                          maxLength={25}
                          className="montserrat text-[10px] uppercase w-full bg-transparent border border-transparent focus:border-black outline-none duration-300 focus:ring-0"
                        />
                        {activeField === hCatId && (
                          <p className="text-xs text-gray-500 text-right m-0">{(formData[hCatId] || "").length}/25</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
        {currentPageNumber}
      </div>
    </div>
  );
    })}

    {/* page 7 */}
    <div className="a4-container bg-white relative overflow-hidden flex flex-col px-16 pt-16">
      
      <div className="flex justify-center mb-4">
        <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
          <img
            src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
            alt="Icon"
            className="w-8 h-5 brightness-0"
          />
        </div>
      </div>
      

      <div className="absolute top-5 right-0 w-[200px] h-[200px]">
        <img 
          src="./assets/circularLogo.png" 
          alt="Zorba Celebrate Life" 
          className="w-full h-full object-contain "
        />
      </div>

      <div className="mt-20 mb-16">
        <span className="text-[12px] tracking-[0.2em] uppercase block mb-6 montserrat">
          ABOUT US
        </span>
        <div className="flex items-baseline gap-3">
          <input
            type="text"
            placeholder="Our Story"
            value={formData.aboutUs_title || ""}
            onChange={(e) => handleChange("aboutUs_title", e.target.value)}
            onFocus={() => setActiveField("aboutUs_title")}
            onBlur={() => setActiveField(null)}
            maxLength={20}
            className="playfair italic font-light text-5xl bg-transparent border border-transparent focus:border-black outline-none w-full"
          />
        </div>
        {activeField === "aboutUs_title" && (
            <p className="text-xs text-gray-500 text-right">{(formData.aboutUs_title || "").length}/20</p>
        )}
      </div>

      <div className="flex flex-col items-end w-full pr-4 mt-12">
        <div className="max-w-[480px] w-full">
          <textarea
            placeholder="Write your story here..."
            value={formData.aboutUs_para || ""}
            onChange={(e) => handleChange("aboutUs_para", e.target.value)}
            onFocus={() => setActiveField("aboutUs_para")}
            onBlur={() => setActiveField(null)}
            maxLength={500}
            rows={10}
            className="montserrat text-[14px] leading-[1.8] text-justify tracking-wide w-full bg-transparent border border-transparent focus:border-black outline-none resize-none p-2"
          />
          {activeField === "aboutUs_para" && (
            <p className="text-xs text-gray-500 text-right">{(formData.aboutUs_para || "").length}/500</p>
          )}
          
          <div 
            className="w-full h-80 mt-5 border-2 border-gray-300 cursor-pointer overflow-hidden flex items-center justify-center bg-gray-50"
            onClick={() => openFilePicker("aboutUs_img")}
          >
            {images.aboutUs_img ? (
              <img 
                src={images.aboutUs_img} 
                alt="About Us" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-gray-400">
                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="16" height="13" rx="2" />
                  <circle cx="6.5" cy="8.5" r="1.5" />
                  <path d="M2 13L6 9L11 14L14 11L18 15" />
                  <circle cx="17" cy="17" r="6" fill="white" />
                  <path d="M17 14V20M14 17H20" />
                </svg>
                <span className="mt-2 font-sans text-sm">Upload WebP Image</span>
              </div>
            )}
            <input
              type="file"
              accept="image/webp"
              ref={(el) => (fileInputRefs.current["aboutUs_img"] = el)}
              onChange={(e) => handleImageUpload(e, "aboutUs_img")}
              className="hidden"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
        {4 + pages.length + chunkArray(recommendationCities, 2).length + 1}
      </div>
    </div>

    {/* page 8 */}
    <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-20 pt-28">
      
      <div className="w-full mb-10 px-5">
        <textarea
          placeholder="THIS HAS BECOME OUR ATTEMPT..."
          value={formData.page8_top_text || ""}
          onChange={(e) => handleChange("page8_top_text", e.target.value)}
          onFocus={() => setActiveField("page8_top_text")}
          onBlur={() => setActiveField(null)}
          maxLength={150}
          rows={3}
          className="montserrat text-[13px] leading-[1.8] tracking-[0.15em] text-left uppercase w-full bg-transparent border border-transparent focus:border-black outline-none resize-none"
        />
        {activeField === "page8_top_text" && (
          <p className="text-xs text-gray-500">{(formData.page8_top_text || "").length}/150</p>
        )}
      </div>

      <div 
        className="w-full h-[500px] mb-10 border-2 border-gray-300 cursor-pointer overflow-hidden flex items-center justify-center bg-gray-50"
        onClick={() => openFilePicker("page8_imgs1")}
      >
        {images.page8_imgs1 ? (
          <img 
            src={images.page8_imgs1} 
            alt="Landscape" 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center text-gray-400">
            <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="4" width="16" height="13" rx="2" />
              <circle cx="6.5" cy="8.5" r="1.5" />
              <path d="M2 13L6 9L11 14L14 11L18 15" />
              <circle cx="17" cy="17" r="6" fill="white" />
              <path d="M17 14V20M14 17H20" />
            </svg>
            <span className="mt-2 font-sans text-sm">Upload WebP Image</span>
          </div>
        )}
        <input
          type="file"
          accept="image/webp"
          ref={(el) => (fileInputRefs.current["page8_imgs1"] = el)}
          onChange={(e) => handleImageUpload(e, "page8_imgs1")}
          className="hidden"
        />
      </div>

      <div className="w-full px-4">
        <textarea
          placeholder="Zorba Stays is our hope..."
          value={formData.page8_bottom_para || ""}
          onChange={(e) => handleChange("page8_bottom_para", e.target.value)}
          onFocus={() => setActiveField("page8_bottom_para")}
          onBlur={() => setActiveField(null)}
          maxLength={500}
          rows={8}
          className="montserrat text-[14px] leading-[1.8] text-slate-700 text-justify tracking-wide w-full bg-transparent border border-transparent focus:border-black outline-none resize-none"
        />
        {activeField === "page8_bottom_para" && (
          <p className="text-xs text-gray-500 text-right">{(formData.page8_bottom_para || "").length}/500</p>
        )}
      </div>

      <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
        {4 + pages.length + chunkArray(recommendationCities, 2).length + 2}
      </div>
    </div>

    {/* page 9 */}
    <div 
      className="a4-container relative overflow-hidden text-white"
      style={{ backgroundColor: '#1a2421' }}
    >

      <div className="absolute inset-0 flex flex-col mb-28 items-center justify-center text-center px-10">
        
        <img 
          src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
          alt="logo"
          className="w-28 mb-20 brightness-0 invert"
        />

        <h2 className="playfair text-4xl leading-[1.6] tracking-wider mb-5">
          <span className="mr-20">It's all about the journey,</span>    
          <br />
          <span className="ml-60">not the destination.</span>
        </h2>
      </div>

      <div className="absolute bottom-10 left-0 w-full px-16 flex justify-between text-[10px] tracking-[0.25em] uppercase montserrat">
        
        <div className="flex flex-col gap-2">
          <a href="https://zorbastays.com/" target="_blank" rel="noopener noreferrer">
            <span>@ZORBASTAYS</span>
          </a>
          <a href="mailto:info@zorbastays.com">
            <span>INFO@ZORBASTAYS.COM</span>
          </a>
        </div>

        <div className="flex flex-col gap-2 text-right">
          <a href="tel:+919016772761"><span>+ 91 90167 72761</span></a>
          <a href="tel:+916355231066"><span>+ 91 63552 31066</span></a>
        </div>

      </div>

    </div>

      
    </div>
  );
};

export default ItineraryPdfElementor;