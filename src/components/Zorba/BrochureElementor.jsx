import React, { useEffect, useState, useRef } from "react";
import { GrFormCheckmark } from "react-icons/gr";
import { IoMdClose } from "react-icons/io";


const BrochureElementor = () => {
  const [images, setImages] = useState({});
  const fileInputRefs = useRef({});

  const handleImageUpload = (e, key) => {
  const file = e.target.files[0];

  if (file && file.type === "image/webp") {
    setImages((prev) => ({
      ...prev,
      [key]: URL.createObjectURL(file),
    }));
  } else {
    alert("Only .webp images are allowed");
  }
};

const openFilePicker = (key) => {
  if (fileInputRefs.current[key]) {
    fileInputRefs.current[key].click();
  }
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

//Amenities
  const [showPopup, setShowPopup] = useState(false);
  const [, setSearchActive] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [tempSelected, setTempSelected] = useState([]);
  const [error, setError] = useState("");

  const amenitiesList = [
  { name: "Entertainment Area", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/4bf1c038-d95f-4c27-8eab-79f359a5bc00/public" },
  { name: "Catering Services", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/bb6704a9-44e9-4585-21a6-7abcd98cc300/public" },
  { name: "Bar", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/f62815e3-de4a-4a8b-ed8c-53540d691100/public" },
  { name: "Bathtub", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/1936fb51-8d47-4312-7d29-775ce395c400/public" },
  { name: "Bedroom", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/06e7dd94-ed3d-4b6e-15d4-f2217c3cf900/public" },
  { name: "Chef", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/3c80fd6c-6236-4c27-6907-f6a12a548e00/public" },
  { name: "Evening Turndown Services", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/b7f24198-46a9-4d9d-5677-899fa62cf300/public" },
  { name: "GYM", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/d52c9441-5857-42da-a0c7-9029cd39ae00/public" },
  { name: "Game", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/a42d3f5f-4509-4d42-b654-234ca3cb4f00/public" },
  { name: "Gazebo", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/96201a25-4565-470c-ec62-287d2eaca000/public" },
  { name: "Jacuzzi", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/a278477b-7a08-454c-29dc-e83536a84000/public" },
  { name: "Garden", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/196104dc-f22e-4bc4-a0e7-54876564b200/public" },
  { name: "Kitchen", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/82b84600-29c2-4c6a-dba0-b693efa3ee00/public" },
  { name: "Power Backup", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/66c1654e-17e2-429a-ef3c-8edb9fbfbc00/public" },
  { name: "Property Manager", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/f3d9b4f4-5b09-4d81-7ab6-089ed2823300/public" },
  { name: "Loungers", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/e8063a6e-d84d-4aa0-d4ea-bb2235ba5400/public" },
  { name: "Pool", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/38baf459-b4a1-46a8-07b3-f44a552d5700/public" },
  { name: "Paddy Field View", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/4c09cb21-d73e-4936-f39b-962e088de800/public" },
  { name: "Toiletries", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/d931ddba-e976-439f-01c8-d09cb9a09500/public" },
  { name: "Scenic View", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/5e713758-7d3d-4060-33fb-721ad7532e00/public" },
  { name: "Wifi", imgSrc: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/1a095f92-8093-44d6-8865-87528b883400/public" }
];

  const filteredAmenities = amenitiesList.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (item) => {
    const exists = tempSelected.find((a) => a.name === item.name);

    if (exists) {
      setTempSelected(tempSelected.filter((a) => a.name !== item.name));
    } else {
      if (tempSelected.length < 20) {
        setTempSelected([...tempSelected, item]);
      }
    }
  };

  const handleOk = () => {
    if (tempSelected.length === 0) {
      setError("Select 1 amenity compulsory");
      return;
    }

    setSelectedAmenities(tempSelected);
    setShowPopup(false);
    setSearchActive(false);
    setError("");
  };

  const chunkAmenities = (arr, size) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  const pages = chunkAmenities(selectedAmenities, 10);

  //
 const page2Ref = useRef(null);

useEffect(() => {
  const currentRef = page2Ref.current;

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      const entry = entries[0];

      if (entry.isIntersecting) {
        setTimeout(() => {
          setShowPopup(true);
        }, 1000);

        observerInstance.unobserve(entry.target);
      }
    },
    {
      threshold: 0.6,
    }
  );

  if (currentRef) {
    observer.observe(currentRef);
  }

  return () => {
    if (currentRef) {
      observer.unobserve(currentRef);
    }
  };
}, []);

// close button
const handleCancel = () => {
    setTempSelected(selectedAmenities); 
    setShowPopup(false);
    setError("");
  };

//
const BottomLogo = () => (
  <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
    <div className="flex justify-center items-center space-x-4">
      <div className="w-12 h-[1px] bg-gray-400"></div>

      <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
        <img
          src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
          alt="logo"
          className="w-8 h-5 brightness-0"
        />
      </div>

      <div className="w-12 h-[1px] bg-gray-400"></div>
    </div>
  </div>
);

  return (
     <div className="bg-white min-h-screen flex flex-col items-center gap-5 py-10 print:gap-0 print:py-0 print:bg-[#f8f7f6]">
            <style
              dangerouslySetInnerHTML={{
                __html: `
            @page {
              size: A4 portrait;
              margin: 0;
            }

            @media print {
              html, body {
                width: 210mm;
                margin: 0;
                padding: 0;
                height: auto !important;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }

              body {
                zoom: 100%;
              }

              .print-page {
                width: 210mm !important;
                min-height: 297mm !important;
                page-break-after: always;
                break-after: page;
                page-break-inside: avoid;
                break-inside: avoid;
                margin: 0 !important;
              }

              .print-page:last-of-type {
                page-break-after: auto !important;
                break-after: auto !important;
              }

              .shadow-md {
                box-shadow: none !important;
              }
            }
          `,
              }}
            />

            {/* PAGE 1 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative flex flex-col items-center p-12">
              <div className="absolute top-0 left-12 w-[1px] h-80 bg-gray-400"></div>
              <div className="absolute top-0 left-20 w-[1px] h-60 bg-gray-400"></div>

              <div className="mt-8 flex flex-col items-center">
                <img
                  src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9fc19416-6ee2-42fd-bc5a-4f0b5dc29800/public"
                  alt="House of Basho"
                  className="h-28 w-auto object-contain"
                />
              </div>
              <div className="mt-20 text-center">
                <input
                  type="text"
                  placeholder="The Villa Name"
                  value={formData.villaName}
                  onChange={(e) => handleChange("villaName", e.target.value)}
                  onFocus={() => setActiveField("villaName")}
                  onBlur={() => setActiveField(null)}
                  maxLength={25}
                  className="text-4xl PlayfairDisplay text-gray-800 tracking-wide bg-transparent 
                   border border-transparent text-center 
                  focus:border-black outline-none duration-300 focus:ring-0"
                />

                {activeField === "villaName" && (
                  <p className="text-xs text-gray-500 ">
                    {(formData.villaName || "").length}/25
                  </p>
                )}
              </div>

              <div className="mt-20 w-full relative group px-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="ENTER TEXT..."
                    value={formData.topText || ""}
                    onChange={(e) => handleChange("topText", e.target.value)}
                    onFocus={() => setActiveField("topText")}
                    onBlur={() => setActiveField(null)}
                    maxLength={60}
                    className="montserrat w-full py-2 pl-2 pr-4 text-xs tracking-widest uppercase text-right
                    bg-transparent border border-transparent duration-300
                    focus:border-black focus:ring-0 outline-none"
                        />

                  {activeField === "topText" && (
                    <p className="text-[10px] text-gray-500 text-right">
                      {(formData.topText || "").length}/60
                    </p>
                  )}
                </div>

                <div
                  className="w-full aspect-[4/3] bg-transparent overflow-hidden cursor-pointer border-2 border-gray-300"
                  onClick={() => openFilePicker("page1")}
                >
                  {images.page1 ? (
                    <img
                      src={images.page1}
                      alt="Uploaded"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="mb-2"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span>Add Only Webp img</span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/webp"
                    ref={(el) => (fileInputRefs.current["page1"] = el)}
                    onChange={(e) => handleImageUpload(e, "page1")}
                    className="hidden"
                  />
                </div>
                <div className="absolute -mt-2 right-0 transform z-10 w-full">
                  <input
                    type="text"
                    placeholder="Add Location..."
                    value={formData.location || ""}
                    onChange={(e) => handleChange("location", e.target.value)}
                    onFocus={() => setActiveField("location")}
                    onBlur={() => setActiveField(null)}
                    maxLength={20}
                    className="w-full mx-auto windsong italic text-5xl text-gray-900 text-right
                    outline-none bg-transparent border-b border-t-0 border-r-0 border-l-0 border-b-transparent
                  focus:border-b-black duration-300 focus:ring-0 focus:outline-none"
                  />

                  {activeField === "location" && (
                    <p className="text-xs text-gray-500 text-right">
                      {(formData.location || "").length}/20
                    </p>
                  )}
                </div>
              </div>

              <div className="montserrat absolute bottom-3">
                <div className="flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">
                  <a
                    href="https://zorbastays.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>www.zorbastays.com</span>
                  </a>

                  <span className="h-3 w-[1px] bg-gray-400"></span>

                  <a href="mailto:info@zorbastays.com">
                    <span>info@zorbastays.com</span>
                  </a>

                  <span className="h-3 w-[1px] bg-gray-400"></span>

                  <span>63552-31066, 98750-28066</span>
                </div>
              </div>
            </div>
 
            {/* PAGE 2 */}
            <>
              {pages.length === 0 ? (
                <div 
                  ref={page2Ref}
                  className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-16"
                >
                  <div>
                    <p className="text-3xl font-serif italic text-gray-800">The</p>
                    <h2 className="text-5xl PlayfairDisplay tracking-widest text-gray-800 uppercase mt-2">
                      AMENITIES
                    </h2>
                  </div>

                  <div className="flex justify-center items-center mt-32">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPopup(true);
                      }}
                      className="border px-8 py-3 rounded-md text-gray-700 hover:bg-gray-100"
                    >
                      + Add Amenities
                    </button>

                  </div>

                  <BottomLogo />
                </div>
              ) : (
                pages.map((page, pageIndex) => (
                  <div
                    key={pageIndex}
                    ref={page2Ref}
                    onClick={() => setShowPopup(true)}
                    className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-16 mb-10 cursor-pointer"
                  >

                    {pageIndex === 0 && (
                      <div>
                        <p className="text-3xl font-serif italic text-gray-800">The</p>
                        <h2 className="text-5xl PlayfairDisplay tracking-widest text-gray-800 uppercase mt-2">
                          AMENITIES
                        </h2>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-y-12 mt-20">
                      {page.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <div className="w-24 h-24 flex items-center justify-center">
                            <img
                              src={item.imgSrc}
                              alt={item.name}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>

                          <p className="uppercase tracking-widest text-sm">
                            {item.name}
                          </p>
                        </div>
                      ))}
                    </div>

                    <BottomLogo />
                  </div>
                ))
              )}

              {showPopup && (
              <div className="fixed inset-0 bg-black/40 flex justify-center items-start pt-20 z-50">
                <div className="bg-white max-w-5xl rounded-xl p-6 relative">
                  
                  {selectedAmenities.length > 0 && (
                    <button 
                      onClick={handleCancel}
                      className="absolute top-4 right-4 text-gray-400 hover:text-black"
                    >
                      <IoMdClose size={20}/>
                    </button>
                  )}

                  <h2 className="text-2xl text-center font-semibold">Amenities</h2>
                  <p className="text-center text-gray-500 mb-2">
                    {tempSelected.length} selected
                  </p>

                  <input
                    type="text"
                    placeholder="Search amenities..."
                    value={search}
                    onFocus={() => setSearchActive(true)}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full border rounded-lg px-4 py-3 mb-4 focus:border-black outline-none duration-300 focus:ring-0"
                  />

                  {error && (
                    <p className="text-red-500 text-sm text-center mb-3">{error}</p>
                  )}

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-[350px] overflow-y-auto overflow-hidden">
                    {filteredAmenities.map((item, index) => {
                      const isSelected = tempSelected.find((a) => a.name === item.name);
                      return (
                        <div
                          key={index}
                          onClick={() => handleSelect(item)}
                          className={`relative p-2 border rounded-lg cursor-pointer flex flex-col items-center w-40 h-40
                          ${isSelected ? "border-black bg-gray-100" : "border-gray-200"}`}
                        >
                          <div className="absolute top-2 right-2">
                            <div
                              className={`w-4 h-4 rounded-full flex items-center justify-center border
                              ${isSelected ? "bg-black border-black" : "border-gray-400 bg-white"}`}
                            >
                              {isSelected && <GrFormCheckmark className="text-white"/>}
                            </div>
                          </div>
                          <div className="w-24 h-24 flex items-center justify-center">
                            <img src={item.imgSrc} alt={item.name} className="max-w-full max-h-full object-contain" />
                          </div>
                          <p className="text-xs mt-3 text-center tracking-wide">{item.name}</p>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-end mt-6 space-x-3">
                    <button
                      onClick={handleOk}
                      className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800"
                    >
                      OK
                    </button>
                  </div>
                </div>
              </div>
            )}
            </>

            {/* PAGE 3 */}
            <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
              <div className="mb-8 ml-5">
                <h1 className="text-3xl font-serif italic text-gray-800 leading-tight">
                  The
                </h1>
                <h2 className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2">
                  Villa
                </h2>
              </div>
              <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
                <div>
                  <textarea
                    placeholder="Start Writing..."
                    value={formData.villaDesc1 || ""}
                    onChange={(e) => handleChange("villaDesc1", e.target.value)}
                    onFocus={() => setActiveField("villaDesc1")}
                    onBlur={() => setActiveField(null)}
                    maxLength={450}
                    rows={6}
                    className="w-full bg-transparent resize-none p-2
                  border border-transparent outline-none
                  focus:border-black transition-all duration-300 focus:ring-0"
                  />

                  {activeField === "villaDesc1" && (
                    <p className="text-xs text-gray-500 text-right">
                      {(formData.villaDesc1 || "").length}/450
                    </p>
                  )}
                </div>

                <div>
                  <textarea
                    placeholder="Start Writing..."
                    value={formData.villaDesc2 || ""}
                    onChange={(e) => handleChange("villaDesc2", e.target.value)}
                    onFocus={() => setActiveField("villaDesc2")}
                    onBlur={() => setActiveField(null)}
                    maxLength={350}
                    rows={5}
                    className="w-full bg-transparent outline-none resize-none p-2
                    border border-transparent
                  focus:border-black focus:ring-0 transition-all duration-300"
                    />

                  {activeField === "villaDesc2" && (
                    <p className="text-xs text-gray-500 text-right">
                      {(formData.villaDesc2 || "").length}/350
                    </p>
                  )}
                </div>
              </div>

              <div
                className="absolute left-12 right-12 h-[430px] z-20 bottom-[110px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                onClick={() => openFilePicker("page3")}
              >
                {images.page3 ? (
                  <img
                    src={images.page3}
                    alt="Uploaded"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-gray-500">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                      <rect
                        x="2"
                        y="4"
                        width="16"
                        height="13"
                        rx="2"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                      <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                      <path
                        d="M2 13L6 9L11 14L14 11L18 15"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="17"
                        cy="17"
                        r="6"
                        fill="white"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M17 14V20M14 17H20"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                    </svg>

                    <span className="mt-2">Add Only Webp img</span>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/webp"
                  ref={(el) => (fileInputRefs.current["page3"] = el)}
                  onChange={(e) => handleImageUpload(e, "page3")}
                  className="hidden"
                />
              </div>

              <div className="absolute left-8 w-28 h-28 opacity-20 grayscale z-10 bottom-[19px]">
                <img
                  src="https://zorbastays.com/android-chrome-512x512.png"
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* PAGE 4 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative">
              <div className="w-full h-full flex flex-col pt-20 px-16 relative">
                <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-20">
                  The way we curate.
                </h2>

                <div className="relative w-full flex-1">
                  <div className="absolute inset-0 flex justify-center pointer-events-none">
                    <svg
                      width="600"
                      height="700"
                      viewBox="0 0 400 700"
                      fill="none"
                      className="opacity-60"
                    >
                      <path
                        d="M200 10   
                        C 560 150, 580 300, 200 310 
                        C -50 400, 0 420, 360 600"
                        stroke="#d4dccf"
                        strokeWidth="6"
                        fill="transparent"
                      />
                      <circle cx="200" cy="10" r="8" fill="#cdd6c8" />
                      <circle cx="385" cy="100" r="8" fill="#cdd6c8" />
                      <circle cx="200" cy="310" r="8" fill="#cdd6c8" />
                      <circle cx="180" cy="510" r="8" fill="#cdd6c8" />
                      <circle cx="355" cy="600" r="8" fill="#cdd6c8" />
                    </svg>
                  </div>

                  <div className="relative z-10 flex flex-col space-y-3 -mt-10">
                    <div className="max-w-[285px] self-start">
                      <textarea
                        placeholder="Title..."
                        value={formData.curateTitle1 || ""}
                        onChange={(e) =>
                          handleChange("curateTitle1", e.target.value)
                        }
                        onFocus={() => setActiveField("curateTitle1")}
                        onBlur={() => setActiveField(null)}
                        maxLength={35}
                        className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
                        w-full resize-none leading-tight overflow-hidden
                        border border-transparent focus:ring-0 
                        focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateTitle1" && (
                        <p className="text-xs text-gray-500">
                          {(formData.curateTitle1 || "").length}/35
                        </p>
                      )}

                      <textarea
                        placeholder="Start Writing..."
                        value={formData.curateDesc1 || ""}
                        onChange={(e) =>
                          handleChange("curateDesc1", e.target.value)
                        }
                        onFocus={() => setActiveField("curateDesc1")}
                        onBlur={() => setActiveField(null)}
                        maxLength={100}
                        rows={4}
                        className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
                        w-full resize-none focus:ring-0
                        border border-transparent
                        focus:border-black transition-all duration-300"
                          />

                      {activeField === "curateDesc1" && (
                        <p className="text-xs text-gray-500 text-right">
                          {(formData.curateDesc1 || "").length}/100
                        </p>
                      )}
                    </div>

                    <div className="max-w-[280px] w-full self-end mr-20">
                      <textarea
                        placeholder="Title..."
                        value={formData.curateTitle2 || ""}
                        onChange={(e) =>
                          handleChange("curateTitle2", e.target.value)
                        }
                        onFocus={() => setActiveField("curateTitle2")}
                        onBlur={() => setActiveField(null)}
                        maxLength={35}
                        className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
                         w-full resize-none leading-tight overflow-hidden
                        border border-transparent focus:ring-0
                     focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateTitle2" && (
                        <p className="text-xs text-gray-500">
                          {(formData.curateTitle2 || "").length}/35
                        </p>
                      )}

                      <textarea
                        placeholder="Start Writing..."
                        value={formData.curateDesc2 || ""}
                        onChange={(e) =>
                          handleChange("curateDesc2", e.target.value)
                        }
                        onFocus={() => setActiveField("curateDesc2")}
                        onBlur={() => setActiveField(null)}
                        maxLength={100}
                        rows={4}
                        className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
                        w-full resize-none
                         border border-transparent focus:ring-0
                       focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateDesc2" && (
                        <p className="text-xs text-gray-500 text-right">
                          {(formData.curateDesc2 || "").length}/100
                        </p>
                      )}
                    </div>

                    <div className="max-w-[285px] w-full self-end mr-12">
                      <textarea
                        placeholder="Title..."
                        value={formData.curateTitle3 || ""}
                        onChange={(e) =>
                          handleChange("curateTitle3", e.target.value)
                        }
                        onFocus={() => setActiveField("curateTitle3")}
                        onBlur={() => setActiveField(null)}
                        maxLength={35}
                        className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
                        w-full resize-none leading-tight overflow-hidden
                        border border-transparent focus:ring-0
                        focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateTitle3" && (
                        <p className="text-xs text-gray-500">
                          {(formData.curateTitle3 || "").length}/35
                        </p>
                      )}
                      <textarea
                        placeholder="Start Writing..."
                        value={formData.curateDesc3 || ""}
                        onChange={(e) =>
                          handleChange("curateDesc3", e.target.value)
                        }
                        onFocus={() => setActiveField("curateDesc3")}
                        onBlur={() => setActiveField(null)}
                        maxLength={100}
                        rows={4}
                        className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
                    w-full resize-none focus:ring-0
                    border border-transparent
                    focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateDesc3" && (
                        <p className="text-xs text-gray-500 text-right">
                          {(formData.curateDesc3 || "").length}/100
                        </p>
                      )}
                    </div>

                    <div className="max-w-[285px] self-start">
                      <textarea
                        placeholder="Title..."
                        value={formData.curateTitle4 || ""}
                        onChange={(e) =>
                          handleChange("curateTitle4", e.target.value)
                        }
                        onFocus={() => setActiveField("curateTitle4")}
                        onBlur={() => setActiveField(null)}
                        maxLength={35}
                        className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
                        w-full resize-none leading-tight overflow-hidden
                        border border-transparent focus:ring-0
                        focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateTitle4" && (
                        <p className="text-xs text-gray-500">
                          {(formData.curateTitle4 || "").length}/35
                        </p>
                      )}

                      <textarea
                        placeholder="Start Writing..."
                        value={formData.curateDesc4 || ""}
                        onChange={(e) =>
                          handleChange("curateDesc4", e.target.value)
                        }
                        onFocus={() => setActiveField("curateDesc4")}
                        onBlur={() => setActiveField(null)}
                        maxLength={100}
                        rows={4}
                        className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
                        w-full resize-none focus:ring-0
                        border border-transparent
                        focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateDesc4" && (
                        <p className="text-xs text-gray-500 text-right">
                          {(formData.curateDesc4 || "").length}/100
                        </p>
                      )}
                    </div>

                    <div className="max-w-[285px] w-full self-end mr-5">
                      <textarea
                        placeholder="Title..."
                        value={formData.curateTitle5 || ""}
                        onChange={(e) =>
                          handleChange("curateTitle5", e.target.value)
                        }
                        onFocus={() => setActiveField("curateTitle5")}
                        onBlur={() => setActiveField(null)}
                        maxLength={35}
                        className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
                        w-full resize-none leading-tight overflow-hidden
                        border border-transparent focus:ring-0
                        focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateTitle5" && (
                        <p className="text-xs text-gray-500">
                          {(formData.curateTitle5 || "").length}/35
                        </p>
                      )}

                      <textarea
                        placeholder="Start Writing..."
                        value={formData.curateDesc5 || ""}
                        onChange={(e) =>
                          handleChange("curateDesc5", e.target.value)
                        }
                        onFocus={() => setActiveField("curateDesc5")}
                        onBlur={() => setActiveField(null)}
                        maxLength={100}
                        rows={4}
                        className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
                        w-full resize-none
                        border border-transparent focus:ring-0
                        focus:border-black transition-all duration-300"
                      />

                      {activeField === "curateDesc5" && (
                        <p className="text-xs text-gray-500 text-right">
                          {(formData.curateDesc5 || "").length}/100
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-20 left-0 w-full text-center">
                  <a
                    href="https://zorbastays.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="text-[15px] tracking-[0.1em] text-gray-500">
                      www.zorbastays.com
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* PAGE 5 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12 ">
              <div className="w-full h-full flex flex-col relative">
                <div className="absolute -top-12 left-6 w-[1px] h-[220px] bg-gray-400"></div>

                <div className="flex flex-col items-end z-10 mt-24">
                  <input
                    type="text"
                    placeholder="A private pool..."
                    value={formData.poolTitle || ""}
                    onChange={(e) => handleChange("poolTitle", e.target.value)}
                    onFocus={() => setActiveField("poolTitle")}
                    onBlur={() => setActiveField(null)}
                    maxLength={20}
                    className="waterfall text-7xl text-gray-900 bg-transparent outline-none text-right max-w-[90%]
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "poolTitle" && (
                    <p className="text-xs text-gray-500">
                      {(formData.poolTitle || "").length}/20
                    </p>
                  )}
                </div>

                <div className="w-full flex flex-row space-x-4">
                  <div className="flex flex-col space-y-4 w-[65%]">
                    <div
                      className="aspect-[16/12] border-2 border-gray-300 cursor-pointer overflow-hidden relative"
                      onClick={() => openFilePicker("page5_img1")}
                    >
                      {images.page5_img1 && (
                        <img
                          alt="img"
                          src={images.page5_img1}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="40"
                          height="40"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>
                        <span className="mt-2">Add Only Webp img</span>
                      </div>

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) => (fileInputRefs.current["page5_img1"] = el)}
                        onChange={(e) => handleImageUpload(e, "page5_img1")}
                        className="hidden"
                      />
                    </div>

                    <div
                      className="aspect-[16/12] border-2 border-gray-300 cursor-pointer overflow-hidden relative"
                      onClick={() => openFilePicker("page5_img2")}
                    >
                      {images.page5_img2 && (
                        <img
                          alt="img"
                          src={images.page5_img2}
                          className="w-full h-full object-cover"
                        />
                      )}
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="40"
                          height="40"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>
                        <span className="mt-2">Add Only Webp img</span>
                      </div>

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) => (fileInputRefs.current["page5_img2"] = el)}
                        onChange={(e) => handleImageUpload(e, "page5_img2")}
                        className="hidden"
                      />
                    </div>
                  </div>

                  <div
                    className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden relative h-[400px]"
                    onClick={() => openFilePicker("page5_img3")}
                  >
                    {images.page5_img3 && (
                      <img
                        alt="img"
                        src={images.page5_img3}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>
                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page5_img3"] = el)}
                      onChange={(e) => handleImageUpload(e, "page5_img3")}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="absolute -bottom-40 w-full flex justify-center items-center space-x-4">
                  <div className="w-12 h-[1.5px] bg-gray-400"></div>

                  <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
                    <img
                      src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                      alt="logo"
                      className="w-8 h-5 brightness-0"
                    />
                  </div>

                  <div className="w-12 h-[1.5px] bg-gray-400"></div>
                </div>
              </div>
            </div>

            {/* PAGE 6 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12 overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-5 pointer-events-none translate-x-5 -translate-y-5">
                <img
                  src="https://zorbastays.com/android-chrome-512x512.png"
                  alt="img"
                  className="w-full h-full object-contain grayscale"
                />
              </div>

              <div className="ml-10 mt-6 flex flex-col">
                <input
                  type="text"
                  placeholder="The"
                  value={formData.theTitle || ""}
                  onChange={(e) => handleChange("theTitle", e.target.value)}
                  onFocus={() => setActiveField("theTitle")}
                  onBlur={() => setActiveField(null)}
                  maxLength={10}
                  className="text-3xl italic font-serif text-gray-700 bg-transparent outline-none max-w-[60%]
                  border border-transparent focus:ring-0
                focus:border-black transition-all duration-300"
                />

                {activeField === "theTitle" && (
                  <p className="text-xs text-gray-500">
                    {(formData.theTitle || "").length}/10
                  </p>
                )}

                <input
                  type="text"
                  placeholder="Living"
                  value={formData.livingTitle || ""}
                  onChange={(e) => handleChange("livingTitle", e.target.value)}
                  onFocus={() => setActiveField("livingTitle")}
                  onBlur={() => setActiveField(null)}
                  maxLength={15}
                  className="text-5xl PlayfairDisplay tracking-widest text-gray-800 uppercase bg-transparent outline-none max-w-[90%]
                   border border-transparent focus:ring-0
                focus:border-black transition-all duration-300"
                />

                {activeField === "livingTitle" && (
                  <p className="text-xs text-gray-500">
                    {(formData.livingTitle || "").length}/15
                  </p>
                )}
              </div>

              <div className="montserrat ml-10 mt-3 max-w-[620px] text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
                <div>
                  <textarea
                    placeholder="Start Writing..."
                    value={formData.livingDesc1 || ""}
                    onChange={(e) =>
                      handleChange("livingDesc1", e.target.value)
                    }
                    onFocus={() => setActiveField("livingDesc1")}
                    onBlur={() => setActiveField(null)}
                    maxLength={350}
                    rows={6}
                    className="w-full bg-transparent outline-none resize-none p-2
                    border border-transparent focus:ring-0
                  focus:border-black transition-all duration-300"
                  />

                  {activeField === "livingDesc1" && (
                    <p className="text-xs text-gray-500 text-right">
                      {(formData.livingDesc1 || "").length}/350
                    </p>
                  )}
                </div>

                <div>
                  <textarea
                    placeholder="Start Writing..."
                    value={formData.livingDesc2 || ""}
                    onChange={(e) =>
                      handleChange("livingDesc2", e.target.value)
                    }
                    onFocus={() => setActiveField("livingDesc2")}
                    onBlur={() => setActiveField(null)}
                    maxLength={350}
                    rows={6}
                    className="w-full bg-transparent outline-none resize-none p-2
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "livingDesc2" && (
                    <p className="text-xs text-gray-500 text-right">
                      {(formData.livingDesc2 || "").length}/350
                    </p>
                  )}
                </div>
              </div>

              <div
                className="absolute left-12 right-12 bottom-20 h-[460px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                onClick={() => openFilePicker("page6")}
              >
                {images.page6 ? (
                  <img
                    src={images.page6}
                    alt="Uploaded"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-gray-500">
                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
                      <rect
                        x="2"
                        y="4"
                        width="16"
                        height="13"
                        rx="2"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                      <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                      <path
                        d="M2 13L6 9L11 14L14 11L18 15"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="17"
                        cy="17"
                        r="6"
                        fill="white"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M17 14V20M14 17H20"
                        stroke="black"
                        strokeWidth="1.5"
                      />
                    </svg>

                    <span className="mt-2">Add Only Webp img</span>
                  </div>
                )}

                <input
                  type="file"
                  accept="image/webp"
                  ref={(el) => (fileInputRefs.current["page6"] = el)}
                  onChange={(e) => handleImageUpload(e, "page6")}
                  className="hidden"
                />
              </div>
              <div className="absolute -bottom-16 left-12 flex gap-6">
                <div className="w-[1px] h-36 bg-gray-400"></div>
                <div className="w-[1px] h-36 bg-gray-400"></div>
              </div>
            </div>

            {/* PAGE 7 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="absolute top-0 right-12 z-20 flex flex-col items-end">
                  <input
                    type="text"
                    placeholder="Kitchen & Dining "
                    value={formData.kitchenTitle || ""}
                    onChange={(e) =>
                      handleChange("kitchenTitle", e.target.value)
                    }
                    onFocus={() => setActiveField("kitchenTitle")}
                    onBlur={() => setActiveField(null)}
                    maxLength={20}
                    className="waterfall italic text-7xl drop-shadow-sm bg-transparent outline-none text-right max-w-[80%]
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "kitchenTitle" && (
                    <p className="text-xs text-gray-500">
                      {(formData.kitchenTitle || "").length}/20
                    </p>
                  )}
                </div>

                <div className="flex flex-col space-y-6 w-full pt-20">
                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page7_img1")}
                  >
                    {images.page7_img1 && (
                      <img
                        alt="img"
                        src={images.page7_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page7_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page7_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page7_img2")}
                  >
                    {images.page7_img2 && (
                      <img
                        alt="img"
                        src={images.page7_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page7_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page7_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 8 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col px-12 pt-0 relative">
                <div className="mb-8 ml-5 flex flex-col">
                  <input
                    type="text"
                    placeholder="The"
                    value={formData.TheBedTitle || ""}
                    onChange={(e) =>
                      handleChange("TheBedTitle", e.target.value)
                    }
                    onFocus={() => setActiveField("TheBedTitle")}
                    onBlur={() => setActiveField(null)}
                    maxLength={10}
                    className="text-3xl font-serif italic text-gray-800 leading-tight mt-2 bg-transparent outline-none w-fit
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "TheBedTitle" && (
                    <p className="text-xs text-gray-500">
                      {(formData.TheBedTitle || "").length}/10
                    </p>
                  )}

                  <input
                    type="text"
                    placeholder="BEDROOMS"
                    value={formData.bedroomTitle || ""}
                    onChange={(e) =>
                      handleChange("bedroomTitle", e.target.value)
                    }
                    onFocus={() => setActiveField("bedroomTitle")}
                    onBlur={() => setActiveField(null)}
                    maxLength={15}
                    className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2 bg-transparent outline-none w-fit
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "bedroomTitle" && (
                    <p className="text-xs text-gray-500">
                      {(formData.bedroomTitle || "").length}/15
                    </p>
                  )}
                </div>

                <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
                  <div>
                    <textarea
                      placeholder="Start Writing..."
                      value={formData.BedDesc1 || ""}
                      onChange={(e) => handleChange("BedDesc1", e.target.value)}
                      onFocus={() => setActiveField("BedDesc1")}
                      onBlur={() => setActiveField(null)}
                      maxLength={350}
                      rows={6}
                      className="w-full bg-transparent outline-none resize-none p-2
                      border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                    />

                    {activeField === "BedDesc1" && (
                      <p className="text-xs text-gray-500 text-right">
                        {(formData.BedDesc1 || "").length}/350
                      </p>
                    )}
                  </div>

                  <div>
                    <textarea
                      placeholder="Start Writing..."
                      value={formData.BedDesc2 || ""}
                      onChange={(e) => handleChange("BedDesc2", e.target.value)}
                      onFocus={() => setActiveField("BedDesc2")}
                      onBlur={() => setActiveField(null)}
                      maxLength={300}
                      rows={5}
                      className="w-full bg-transparent outline-none resize-none p-2
                      border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                    />

                    {activeField === "BedDesc2" && (
                      <p className="text-xs text-gray-500 text-right">
                        {(formData.BedDesc2 || "").length}/300
                      </p>
                    )}
                  </div>
                </div>

                <div
                  className="montserrat flex flex-col space-y-4 text-gray-800 tracking-widest text-[14.5px] text-justify leading-relaxed"
                  style={{ wordSpacing: "1px" }}
                ></div>

                <div
                  className="mt-5 w-full overflow-hidden border-2 border-gray-300 h-[450px] cursor-pointer"
                  onClick={() => openFilePicker("page8")}
                >
                  {images.page8 ? (
                    <img
                      src={images.page8}
                      alt="Uploaded"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>
                  )}

                  <input
                    type="file"
                    accept="image/webp"
                    ref={(el) => (fileInputRefs.current["page8"] = el)}
                    onChange={(e) => handleImageUpload(e, "page8")}
                    className="hidden"
                  />
                </div>

                <div className="absolute -bottom-12 left-0 w-full flex justify-center items-center space-x-4">
                  <div className="w-12 h-[1px] bg-gray-400"></div>

                  <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
                    <img
                      src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                      alt="Logo"
                      className="w-7 h-5 brightness-0 opacity-70"
                    />
                  </div>

                  <div className="w-12 h-[1px] bg-gray-400"></div>
                </div>
              </div>
            </div>

            {/* PAGE 9 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-8">
                <div className="flex flex-col space-y-6 w-full">
                  <div
                    className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page9_img1")}
                  >
                    {images.page9_img1 && (
                      <img
                        alt="img"
                        src={images.page9_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page9_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page9_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page9_img2")}
                  >
                    {images.page9_img2 && (
                      <img
                        alt="img"
                        src={images.page9_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page9_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page9_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 10 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-8">
                <div className="flex flex-col space-y-6 w-full">
                  <div
                    className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page10_img1")}
                  >
                    {images.page10_img1 && (
                      <img
                        alt="img"
                        src={images.page10_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page10_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page10_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page10_img2")}
                  >
                    {images.page10_img2 && (
                      <img
                        alt="img"
                        src={images.page10_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>
                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page10_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page10_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 11 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="flex flex-col space-y-4 w-full h-full pb-16">
                  <div
                    className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page11_img1")}
                  >
                    {images.page11_img1 ? (
                      <img
                        src={images.page11_img1}
                        alt="Master Bedroom"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="60"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>

                        <span className="mt-2">Add Only Webp img</span>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page11_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page11_img1")}
                      className="hidden"
                    />
                  </div>

                  <div className="flex space-x-4 w-full h-[450px]">
                    <div
                      className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page11_img2")}
                    >
                      {images.page11_img2 ? (
                        <img
                          src={images.page11_img2}
                          alt="Bedroom Seating"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>

                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page11_img2"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page11_img2")}
                        className="hidden"
                      />
                    </div>

                    <div
                      className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page11_img3")}
                    >
                      {images.page11_img3 ? (
                        <img
                          src={images.page11_img3}
                          alt="Bedroom Detail"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>

                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page11_img3"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page11_img3")}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 12 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="flex flex-col space-y-4 w-full h-full pb-16">
                  <div
                    className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page12_img1")}
                  >
                    {images.page12_img1 ? (
                      <img
                        src={images.page12_img1}
                        alt="Master Bedroom"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="60"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>

                        <span className="mt-2">Add Only Webp img</span>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page12_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page12_img1")}
                      className="hidden"
                    />
                  </div>

                  <div className="flex space-x-4 w-full items-start">
                    <div
                      className="flex-1 h-[300px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page12_img2")}
                    >
                      {images.page12_img2 ? (
                        <img
                          src={images.page12_img2}
                          alt="Bedroom Seating"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page12_img2"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page12_img2")}
                        className="hidden"
                      />
                    </div>

                    <div
                      className="flex-1 h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page12_img3")}
                    >
                      {images.page12_img3 ? (
                        <img
                          src={images.page12_img3}
                          alt="Bedroom Detail"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page12_img3"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page12_img3")}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 13 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="flex flex-col space-y-4 w-full h-full pb-16">
                  <div
                    className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page13_img1")}
                  >
                    {images.page13_img1 ? (
                      <img
                        src={images.page13_img1}
                        alt="Master Bedroom"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="60"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>

                        <span className="mt-2">Add Only Webp img</span>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page13_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page13_img1")}
                      className="hidden"
                    />
                  </div>

                  <div className="flex space-x-4 w-full h-[450px]">
                    <div
                      className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page13_img2")}
                    >
                      {images.page13_img2 ? (
                        <img
                          src={images.page13_img2}
                          alt="Bedroom Seating"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>

                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page13_img2"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page13_img2")}
                        className="hidden"
                      />
                    </div>

                    <div
                      className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page13_img3")}
                    >
                      {images.page13_img3 ? (
                        <img
                          src={images.page13_img3}
                          alt="Bedroom Detail"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>

                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page13_img3"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page13_img3")}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 14 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-8">
                <div className="flex flex-col space-y-6 w-full">
                  <div
                    className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page14_img1")}
                  >
                    {images.page14_img1 && (
                      <img
                        alt="img"
                        src={images.page14_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page14_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page14_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page14_img2")}
                  >
                    {images.page14_img2 && (
                      <img
                        alt="img"
                        src={images.page14_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>
                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page14_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page14_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 15 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="absolute top-0 left-6 z-20 flex items-center w-full">
                  <input
                    type="text"
                    placeholder="Common Areas"
                    value={formData.CommonAreas || ""}
                    onChange={(e) =>
                      handleChange("CommonAreas", e.target.value)
                    }
                    onFocus={() => setActiveField("CommonAreas")}
                    onBlur={() => setActiveField(null)}
                    maxLength={15}
                    className="text-7xl waterfall italic text-gray-800 pr-6 bg-transparent outline-none 
                    w-auto min-w-[330px] max-w-[800px]
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                    style={{
                      width: `${Math.max(200, (formData.CommonAreas?.length || 15) * 22)}px`,
                    }}
                  />

                  {activeField === "CommonAreas" && (
                    <p className="absolute left-40 -bottom-5 text-xs text-gray-500 whitespace-nowrap">
                      {(formData.CommonAreas || "").length}/15
                    </p>
                  )}

                  <div className="flex-1 h-[1px] bg-gray-400"></div>
                </div>

                <div className="absolute top-24 left-10 w-[1px] h-[970px] bg-gray-400"></div>

                <div className="flex flex-col space-y-4 w-full h-[950px] pt-28 pl-16">
                  <div
                    className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page15_img1")}
                  >
                    {images.page15_img1 ? (
                      <img
                        src={images.page15_img1}
                        alt="Common Area"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="60"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>

                        <span className="mt-2">Add Only Webp img</span>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page15_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page15_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page15_img2")}
                  >
                    {images.page15_img2 ? (
                      <img
                        src={images.page15_img2}
                        alt="Lounge Area"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="60"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>

                        <span className="mt-2">Add Only Webp img</span>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page15_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page15_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 16 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-8">
                <div className="flex flex-col space-y-6 w-full">
                  <div
                    className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page16_img1")}
                  >
                    {images.page16_img1 && (
                      <img
                        alt="img"
                        src={images.page16_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page16_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page16_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page16_img2")}
                  >
                    {images.page16_img2 && (
                      <img
                        alt="img"
                        src={images.page16_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>
                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page16_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page16_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 17 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-8">
                <div className="flex flex-col space-y-6 w-full">
                  <div
                    className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page17_img1")}
                  >
                    {images.page17_img1 && (
                      <img
                        alt="img"
                        src={images.page17_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page17_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page17_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page17_img2")}
                  >
                    {images.page17_img2 && (
                      <img
                        alt="img"
                        src={images.page17_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>
                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page17_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page17_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 18 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="flex flex-col space-y-4 w-full h-full pb-16">
                  <div
                    className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page18_img1")}
                  >
                    {images.page18_img1 ? (
                      <img
                        src={images.page18_img1}
                        alt="Master Bedroom"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center h-full text-gray-500">
                        <svg
                          width="60"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <rect
                            x="2"
                            y="4"
                            width="16"
                            height="13"
                            rx="2"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                          <path
                            d="M2 13L6 9L11 14L14 11L18 15"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <circle
                            cx="17"
                            cy="17"
                            r="6"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M17 14V20M14 17H20"
                            stroke="black"
                            strokeWidth="1.5"
                          />
                        </svg>

                        <span className="mt-2">Add Only Webp img</span>
                      </div>
                    )}

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page18_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page18_img1")}
                      className="hidden"
                    />
                  </div>

                  <div className="flex space-x-4 w-full items-start">
                    <div
                      className="flex-1 h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page18_img2")}
                    >
                      {images.page18_img2 ? (
                        <img
                          src={images.page18_img2}
                          alt="Bedroom Seating"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page18_img2"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page18_img2")}
                        className="hidden"
                      />
                    </div>

                    <div
                      className="flex-1 h-[300px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                      onClick={() => openFilePicker("page18_img3")}
                    >
                      {images.page18_img3 ? (
                        <img
                          src={images.page18_img3}
                          alt="Bedroom Detail"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-500">
                          <svg
                            width="60"
                            height="60"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <rect
                              x="2"
                              y="4"
                              width="16"
                              height="13"
                              rx="2"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                            <path
                              d="M2 13L6 9L11 14L14 11L18 15"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <circle
                              cx="17"
                              cy="17"
                              r="6"
                              fill="white"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M17 14V20M14 17H20"
                              stroke="black"
                              strokeWidth="1.5"
                            />
                          </svg>
                          <span className="mt-2">Add Only Webp img</span>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/webp"
                        ref={(el) =>
                          (fileInputRefs.current["page18_img3"] = el)
                        }
                        onChange={(e) => handleImageUpload(e, "page18_img3")}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 19 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-8">
                <div className="flex flex-col space-y-6 w-full">
                  <div
                    className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page19_img1")}
                  >
                    {images.page19_img1 && (
                      <img
                        alt="img"
                        src={images.page19_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page19_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page19_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page19_img2")}
                  >
                    {images.page19_img2 && (
                      <img
                        alt="img"
                        src={images.page19_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>
                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page19_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page19_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 20 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-8">
                <div className="flex flex-col space-y-6 w-full">
                  <div
                    className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page20_img1")}
                  >
                    {images.page20_img1 && (
                      <img
                        alt="img"
                        src={images.page20_img1}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>

                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page20_img1"] = el)}
                      onChange={(e) => handleImageUpload(e, "page20_img1")}
                      className="hidden"
                    />
                  </div>

                  <div
                    className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
                    onClick={() => openFilePicker("page20_img2")}
                  >
                    {images.page20_img2 && (
                      <img
                        alt="img"
                        src={images.page20_img2}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="flex flex-col items-center justify-center h-full text-gray-500">
                      <svg
                        width="60"
                        height="60"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <rect
                          x="2"
                          y="4"
                          width="16"
                          height="13"
                          rx="2"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
                        <path
                          d="M2 13L6 9L11 14L14 11L18 15"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r="6"
                          fill="white"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M17 14V20M14 17H20"
                          stroke="black"
                          strokeWidth="1.5"
                        />
                      </svg>

                      <span className="mt-2">Add Only Webp img</span>
                    </div>
                    <input
                      type="file"
                      accept="image/webp"
                      ref={(el) => (fileInputRefs.current["page20_img2"] = el)}
                      onChange={(e) => handleImageUpload(e, "page20_img2")}
                      className="hidden"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 21 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col px-12 pt-16 relative">
                <div className="mb-12">
                  <input
                    type="text"
                    placeholder="Feel Every Destination"
                    value={formData.Destination || ""}
                    onChange={(e) =>
                      handleChange("Destination", e.target.value)
                    }
                    onFocus={() => setActiveField("Destination")}
                    onBlur={() => setActiveField(null)}
                    maxLength={30}
                    className="text-4xl PlayfairDisplay text-gray-800 bg-transparent outline-none w-full
                     border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "Destination" && (
                    <p className="text-xs text-gray-500">
                      {(formData.Destination || "").length}/30
                    </p>
                  )}

                  <textarea
                    placeholder="Start Writing..."
                    value={formData.DestinationDesc || ""}
                    onChange={(e) =>
                      handleChange("DestinationDesc", e.target.value)
                    }
                    onFocus={() => setActiveField("DestinationDesc")}
                    onBlur={() => setActiveField(null)}
                    maxLength={450}
                    rows={7}
                    className="w-full bg-transparent outline-none resize-none p-2
                    border border-transparent focus:ring-0 mt-5 focus:border-black transition-all duration-300"
                  />

                  {activeField === "DestinationDesc" && (
                    <p className="text-xs text-gray-500 text-right">
                      {(formData.DestinationDesc || "").length}/450
                    </p>
                  )}

                  <div
                    className="relative w-full h-40 mt-5 overflow-hidden rounded-sm bg-cover bg-center flex flex-col items-center justify-center gap-3"
                    style={{ backgroundImage: "url('../assets/03.jpg')" }}
                  >
                    <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>

                    <div className="relative z-10 w-[80%] text-center">
                      <input
                        type="text"
                        placeholder="Check Travel Guide for Your Stay"
                        value={formData.travelTitle || ""}
                        onChange={(e) =>
                          handleChange("travelTitle", e.target.value)
                        }
                        onFocus={() => setActiveField("travelTitle")}
                        onBlur={() => setActiveField(null)}
                        maxLength={40}
                        className="text-2xl font-bold text-gray-800 bg-transparent outline-none text-center w-full
                        border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                      />

                      {activeField === "travelTitle" && (
                        <p className="text-xs text-gray-500 mt-1">
                          {(formData.travelTitle || "").length}/40
                        </p>
                      )}
                    </div>

                    <div className="relative z-10 w-auto text-center">
                      <input
                        type="text"
                        placeholder="Add link"
                        value={formData.travelLink || ""}
                        onChange={(e) =>
                          handleChange("travelLink", e.target.value)
                        }
                        onFocus={() => setActiveField("travelLink")}
                        onBlur={() => setActiveField(null)}
                        className="text-sm px-3 py-1 bg-black text-white text-center print:hidden
                          border border-transparent focus:ring-0 focus:border-white transition-all duration-300 outline-none"
                      />

                      <p className="hidden print:block text-sm px-3 py-1 bg-black text-white text-center">
                        {formData.travelLink || "Add Link"}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Concierge at Your Service"
                    value={formData.Service || ""}
                    onChange={(e) => handleChange("Service", e.target.value)}
                    onFocus={() => setActiveField("Service")}
                    onBlur={() => setActiveField(null)}
                    maxLength={30}
                    className="text-4xl PlayfairDisplay text-gray-800 bg-transparent outline-none w-full
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "Service" && (
                    <p className="text-xs text-gray-500">
                      {(formData.Service || "").length}/30
                    </p>
                  )}

                  <textarea
                    placeholder="Start Writing..."
                    value={formData.ServiceDesc || ""}
                    onChange={(e) =>
                      handleChange("ServiceDesc", e.target.value)
                    }
                    onFocus={() => setActiveField("ServiceDesc")}
                    onBlur={() => setActiveField(null)}
                    maxLength={450}
                    rows={7}
                    className="w-full bg-transparent outline-none resize-none p-2
                    border border-transparent focus:ring-0 mt-5 focus:border-black transition-all duration-300"
                  />

                  {activeField === "ServiceDesc" && (
                    <p className="text-xs text-gray-500 text-right">
                      {(formData.ServiceDesc || "").length}/450
                    </p>
                  )}

                  <div
                    className="relative w-full h-40 mt-5 overflow-hidden rounded-sm bg-cover bg-top flex flex-col items-center justify-center gap-3"
                    style={{ backgroundImage: "url('../assets/03.jpg')" }}
                  >
                    <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>

                    <div className="relative z-10 w-[80%] text-center">
                      <input
                        type="text"
                        placeholder="Explore Concierge Services"
                        value={formData.conciergeTitle || ""}
                        onChange={(e) =>
                          handleChange("conciergeTitle", e.target.value)
                        }
                        onFocus={() => setActiveField("conciergeTitle")}
                        onBlur={() => setActiveField(null)}
                        maxLength={40}
                        className="text-2xl font-bold text-gray-800 bg-transparent outline-none text-center w-full
                         border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                      />

                      {activeField === "conciergeTitle" && (
                        <p className="text-xs text-gray-500 mt-1">
                          {(formData.conciergeTitle || "").length}/40
                        </p>
                      )}
                    </div>

                    <div className="relative z-10 w-auto text-center">
                      <input
                        type="text"
                        placeholder="Add link"
                        value={formData.conciergeLink || ""}
                        onChange={(e) =>
                          handleChange("conciergeLink", e.target.value)
                        }
                        onFocus={() => setActiveField("conciergeLink")}
                        onBlur={() => setActiveField(null)}
                        className="text-sm px-3 py-1 bg-black text-white text-center print:hidden
                         border border-transparent focus:ring-0 focus:border-white transition-all duration-300 outline-none"
                      />

                      <p className="hidden print:block text-sm px-3 py-1 bg-black text-white text-center">
                        {formData.conciergeLink || "Add Link"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 22 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="absolute top-10 right-12 z-20 flex items-center justify-end w-full">
                  <div className="flex-1 h-[1px] bg-gray-400"></div>
                  <span className="waterfall italic text-7xl text-gray-800 pl-6">
                    About Zorba
                  </span>
                </div>

                <div className="absolute top-32 -bottom-12 right-12 w-[1.5px] bg-gray-400"></div>

                <div className="flex flex-col justify-center h-full max-w-[95%] pr-16 pl-8 pt-[350px]">
                  <input
                    type="text"
                    placeholder="Find your self in nature."
                    value={formData.nature || ""}
                    onChange={(e) => handleChange("nature", e.target.value)}
                    onFocus={() => setActiveField("nature")}
                    onBlur={() => setActiveField(null)}
                    maxLength={25}
                    className="text-4xl PlayfairDisplay text-gray-800 mb-1 bg-transparent outline-none
                    border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                  />

                  {activeField === "nature" && (
                    <p className="text-xs text-gray-500">
                      {(formData.nature || "").length}/25
                    </p>
                  )}
                  <div
                    className="montserrat flex flex-col space-y-3 text-gray-800 text-[15px] tracking-widest text-justify"
                    style={{ wordSpacing: "1px" }}
                  >
                    <textarea
                      placeholder="Start Writing..."
                      value={formData.natureDesc1 || ""}
                      onChange={(e) =>
                        handleChange("natureDesc1", e.target.value)
                      }
                      onFocus={() => setActiveField("natureDesc1")}
                      onBlur={() => setActiveField(null)}
                      maxLength={350}
                      rows={8}
                      className="w-full bg-transparent outline-none resize-none p-2
                      border border-transparent focus:ring-0 mt-3
                    focus:border-black transition-all duration-300"
                    />

                    {activeField === "natureDesc1" && (
                      <p className="text-xs text-gray-500 text-right">
                        {(formData.natureDesc1 || "").length}/350
                      </p>
                    )}

                    <textarea
                      placeholder="Start Writing..."
                      value={formData.natureDesc2 || ""}
                      onChange={(e) =>
                        handleChange("natureDesc2", e.target.value)
                      }
                      onFocus={() => setActiveField("natureDesc2")}
                      onBlur={() => setActiveField(null)}
                      maxLength={250}
                      rows={6}
                      className="w-full bg-transparent outline-none resize-none p-2
                       border border-transparent focus:ring-0
                    focus:border-black transition-all duration-300"
                    />

                    {activeField === "natureDesc2" && (
                      <p className="text-xs text-gray-500 text-right">
                        {(formData.natureDesc2 || "").length}/250
                      </p>
                    )}

                    <textarea
                      placeholder="Start Writing..."
                      value={formData.natureDesc3 || ""}
                      onChange={(e) =>
                        handleChange("natureDesc3", e.target.value)
                      }
                      onFocus={() => setActiveField("natureDesc3")}
                      onBlur={() => setActiveField(null)}
                      maxLength={250}
                      rows={7}
                      className="w-full bg-transparent outline-none resize-none p-2
                      border border-transparent focus:ring-0 focus:border-black transition-all duration-300"
                    />

                    {activeField === "natureDesc3" && (
                      <p className="text-xs text-gray-500 text-right">
                        {(formData.natureDesc3 || "").length}/250
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* PAGE 23 */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col justify-between items-center py-24 px-12">
                <div className="flex flex-col items-center mt-60">
                  <img
                    src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public"
                    alt="Zorba Stays"
                    className="h-44 w-auto object-contain brightness-0"
                  />
                </div>

                <div className="absolute bottom-3 items-center space-y-32">
                  <div className="text-center">
                    <span className="waterfall text-7xl block">
                      Indulge in the extraordinary;
                    </span>
                    <span className="waterfall text-6xl block">
                      life's too short for ordinary
                    </span>
                  </div>

                  <div className="flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">
                    <a
                      href="https://zorbastays.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>www.zorbastays.com</span>
                    </a>

                    <span className="h-3 w-[1px] bg-gray-400"></span>

                    <a href="mailto:info@zorbastays.com">
                      <span>info@zorbastays.com</span>
                    </a>

                    <span className="h-3 w-[1px] bg-gray-400"></span>

                    <span>63552-31066, 98750-28066</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
      );
  };
export default BrochureElementor;










// import React, { useState, useRef } from "react";

// const BrochureElementor = () => {
//   const [images, setImages] = useState({});
//   const fileInputRefs = useRef({});

//   const handleImageUpload = (e, key) => {
//   const file = e.target.files[0];

//   if (file && file.type === "image/webp") {
//     setImages((prev) => ({
//       ...prev,
//       [key]: URL.createObjectURL(file),
//     }));
//   } else {
//     alert("Only .webp images are allowed");
//   }
// };

// const openFilePicker = (key) => {
//   if (fileInputRefs.current[key]) {
//     fileInputRefs.current[key].click();
//   }
// };

// // count
// const [formData, setFormData] = useState({

// });
// const [activeField, setActiveField] = useState(null);

// const handleChange = (field, value) => {
//   setFormData((prev) => ({
//     ...prev,
//     [field]: value,
//   }));
// };

//   return (
//     <div className="bg-white min-h-screen flex flex-col items-center gap-5 py-10 print:gap-0 print:py-0 print:bg-[#f8f7f6]">

//       <style
//         dangerouslySetInnerHTML={{
//           __html: `
//             @page {
//               size: A4 portrait;
//               margin: 0;
//             }

//             @media print {
//               html, body {
//                 width: 210mm;
//                 margin: 0;
//                 padding: 0;
//                 height: auto !important;
//                 -webkit-print-color-adjust: exact;
//                 print-color-adjust: exact;
//               }

//               body {
//                 zoom: 100%;
//               }

//               .print-page {
//                 width: 210mm !important;
//                 min-height: 297mm !important;
//                 page-break-after: always;
//                 break-after: page;
//                 page-break-inside: avoid;
//                 break-inside: avoid;
//                 margin: 0 !important;
//               }

//               .print-page:last-of-type {
//                 page-break-after: auto !important;
//                 break-after: auto !important;
//               }

//               .shadow-md {
//                 box-shadow: none !important;
//               }
//             }
//           `,
//         }}
//       />

//       {/* PAGE 1 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative flex flex-col items-center p-12">

//         <div className="absolute top-0 left-12 w-[1px] h-80 bg-gray-400"></div>
//         <div className="absolute top-0 left-20 w-[1px] h-60 bg-gray-400"></div>

//         <div className="mt-8 flex flex-col items-center">
//           <img
//             src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9fc19416-6ee2-42fd-bc5a-4f0b5dc29800/public"
//             alt="House of Basho"
//             className="h-28 w-auto object-contain"
//           />
//         </div>
//         <div className="mt-20 text-center">
//           <input
//             type="text"
//             placeholder="The Villa Name"
//             value={formData.villaName}
//             onChange={(e) => handleChange("villaName", e.target.value)}
//             onFocus={() => setActiveField("villaName")}
//             onBlur={() => setActiveField(null)}
//             maxLength={30}
//             className="text-4xl PlayfairDisplay text-gray-800 tracking-wide bg-transparent 
//             border border-transparent text-center
//             focus:border-black outline-none duration-300 focus:ring-0"
//           />

//           {activeField === "villaName" && (
//             <p className="text-xs text-gray-500 ">
//               {(formData.villaName || "").length}/30
//             </p>
//           )}
//         </div>

//         <div className="mt-20 w-full relative group px-4">
//           <div className="relative">
//               <input
//               type="text"
//               placeholder="ENTER TEXT..."
//               value={formData.topText || ""}
//               onChange={(e) => handleChange("topText", e.target.value)}
//               onFocus={() => setActiveField("topText")}
//               onBlur={() => setActiveField(null)}
//               maxLength={75}
//               className="montserrat w-full py-2 pl-2 pr-4 text-xs tracking-widest uppercase text-right
//                bg-transparent border border-transparent duration-300
//               focus:border-black focus:ring-0 outline-none"
//             />

//             {activeField === "topText" && (
//               <p className="text-[10px] text-gray-500 text-right">
//                 {(formData.topText || "").length}/75
//               </p>
//             )}

//           </div>

//           <div
//             className="w-full aspect-[4/3] bg-transparent overflow-hidden cursor-pointer border-2 border-gray-300"
//             onClick={() => openFilePicker("page1")}
//             >
//             {images.page1 ? (
//                 <img
//                 src={images.page1}
//                 alt="Uploaded"
//                 className="w-full h-full object-cover"
//                 />
//             ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                 <svg
//                         width="60" height="60" viewBox="0 0 24 24" fill="none" className="mb-2" >
//                     <rect
//                         x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5" />
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
//                     <path
//                         d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5" />
//                     <circle
//                         cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path
//                         d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5" />
//                 </svg>

//                 <span>Add Only Webp img</span>

//                 </div>
//             )}
//             <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page1")}
//                 className="hidden"
//             />
//             </div>
//             <div className="absolute -mt-2 right-0 transform z-10 w-full">
//               <input
//                 type="text"
//                 placeholder="Add Location..."
//                 value={formData.location || ""}
//                 onChange={(e) => handleChange("location", e.target.value)}
//                 onFocus={() => setActiveField("location")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={25}
//                 className="w-full mx-auto windsong italic text-5xl text-gray-900 text-right
//                 outline-none bg-transparent border-b border-t-0 border-r-0 border-l-0 border-b-transparent
//               focus:border-b-black duration-300 focus:ring-0 focus:outline-none"
//               />

//               {activeField === "location" && (
//                 <p className="text-xs text-gray-500 text-right">
//                   {(formData.location || "").length}/25
//                 </p>
//               )}


//             </div>
//         </div>

//         <div className="montserrat absolute bottom-3">
//           <div className="flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">

//             <a href="https://zorbastays.com/" target="_blank" rel="noopener noreferrer">
//               <span>www.zorbastays.com</span>
//             </a>

//             <span className="h-3 w-[1px] bg-gray-400"></span>

//             <a href="mailto:info@zorbastays.com">
//               <span>info@zorbastays.com</span>
//             </a>

//             <span className="h-3 w-[1px] bg-gray-400"></span>

//             <span>63552-31066, 98750-28066</span>

//           </div>
//         </div>

//       </div>

//       {/* PAGE 2 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-16">

//         <div>
//             <p className="text-3xl font-serif italic text-gray-800">The</p>
//             <h2 className="text-5xl PlayfairDisplay tracking-widest text-gray-800 uppercase mt-2">
//             AMENITIES
//             </h2>
//         </div>

//         <div className="montserrat absolute bottom-3 left-1/2 transform -translate-x-1/2">
//             <div className="flex justify-center items-center space-x-4">
//             <div className="w-12 h-[1px] bg-gray-400"></div>

//             <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
//                 <img
//                 src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
//                 alt="logo"
//                 className="w-8 h-5 brightness-0"
//                 />
//             </div>

//             <div className="w-12 h-[1px] bg-gray-400"></div>
//             </div>
//         </div>

//       </div>

//       {/* PAGE 3 */}
//       <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">

//         <div className="mb-8 ml-5">
//             <h1 className="text-3xl font-serif italic text-gray-800 leading-tight">
//             The
//             </h1>
//             <h2 className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2">
//             Villa
//             </h2>
//         </div>
//         <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
//           <div>
//               <textarea
//                   placeholder="Start Writing..."
//                   value={formData.villaDesc1 || ""}
//                   onChange={(e) => handleChange("villaDesc1", e.target.value)}
//                   onFocus={() => setActiveField("villaDesc1")}
//                   onBlur={() => setActiveField(null)}
//                   maxLength={500}
//                   rows={6}
//                   className="w-full bg-transparent resize-none p-2
//                   border border-transparent outline-none
//                   focus:border-black transition-all duration-300 focus:ring-0"
//                 />

//                 {activeField === "villaDesc1" && (
//                   <p className="text-xs text-gray-500 text-right">
//                     {(formData.villaDesc1 || "").length}/500
//                   </p>
//                 )}
//           </div>

//           <div>
//               <textarea
//                 placeholder="Start Writing..."
//                 value={formData.villaDesc2 || ""}
//                 onChange={(e) => handleChange("villaDesc2", e.target.value)}
//                 onFocus={() => setActiveField("villaDesc2")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={400}
//                 rows={5}
//                 className="w-full bg-transparent outline-none resize-none p-2
//                 border border-transparent
//                 focus:border-black focus:ring-0 transition-all duration-300"
//               />

//               {activeField === "villaDesc2" && (
//                 <p className="text-xs text-gray-500 text-right">
//                   {(formData.villaDesc2 || "").length}/400
//                 </p>
//               )}

//             </div>

//         </div>

//         <div
//           className="absolute left-12 right-12 h-[430px] z-20 bottom-[110px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//           onClick={() => openFilePicker("page3")}
//         >
//           {images.page3 ? (
//             <img
//               src={images.page3}
//               alt="Uploaded"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500">
//               <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                 <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                 <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                 <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//               </svg>

//               <span className="mt-2">Add Only Webp img</span>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="image/webp"
//             ref={(el) => (fileInputRefs.current["page3"] = el)}
//             onChange={(e) => handleImageUpload(e, "page3")}
//             className="hidden"
//           />
//         </div>


//         <div className="absolute left-8 w-28 h-28 opacity-20 grayscale z-10 bottom-[19px]">
//             <img
//             src="https://zorbastays.com/android-chrome-512x512.png"
//             alt="Logo"
//             className="w-full h-full object-contain"
//             />
//         </div>

//       </div>

//       {/* PAGE 4 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative">
//         <div className="w-full h-full flex flex-col pt-20 px-16 relative">
          
//           <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-20">
//             The way we curate.
//           </h2>

//           <div className="relative w-full flex-1">
            
//             <div className="absolute inset-0 flex justify-center pointer-events-none">
//               <svg
//                 width="600"
//                 height="700"
//                 viewBox="0 0 400 700"
//                 fill="none"
//                 className="opacity-60"
//               >
//                 <path
//                   d="M200 10   
//                     C 560 150, 580 300, 200 310 
//                     C -50 400, 0 420, 360 600"
//                   stroke="#d4dccf"
//                   strokeWidth="6"
//                   fill="transparent"
//                 />
//                 <circle cx="200" cy="10" r="8" fill="#cdd6c8" />
//                 <circle cx="385" cy="100" r="8" fill="#cdd6c8" />
//                 <circle cx="200" cy="310" r="8" fill="#cdd6c8" />
//                 <circle cx="180" cy="510" r="8" fill="#cdd6c8" />
//                 <circle cx="355" cy="600" r="8" fill="#cdd6c8" />
//               </svg>
//             </div>

//             <div className="relative z-10 flex flex-col space-y-3 -mt-10">
//               <div className="max-w-[285px] self-start">
//                 <textarea
//                     placeholder="Title..."
//                     value={formData.curateTitle1 || ""}
//                     onChange={(e) => handleChange("curateTitle1", e.target.value)}
//                     onFocus={() => setActiveField("curateTitle1")}
//                     onBlur={() => setActiveField(null)}
//                     maxLength={50}
//                     className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
//                     w-full resize-none leading-tight overflow-hidden
//                     border border-transparent focus:ring-0 
//                     focus:border-black transition-all duration-300"
//                   />

//                   {activeField === "curateTitle1" && (
//                     <p className="text-xs text-gray-500">
//                       {(formData.curateTitle1 || "").length}/50
//                     </p>
//                   )}

//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc1 || ""}
//                     onChange={(e) => handleChange("curateDesc1", e.target.value)}
//                     onFocus={() => setActiveField("curateDesc1")}
//                     onBlur={() => setActiveField(null)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
//                     w-full resize-none focus:ring-0
//                     border border-transparent
//                     focus:border-black transition-all duration-300"
//                   />

//                   {activeField === "curateDesc1" && (
//                     <p className="text-xs text-gray-500 text-right">
//                       {(formData.curateDesc1 || "").length}/200
//                     </p>
//                   )}
//               </div>

//               <div className="max-w-[280px] w-full self-end mr-20">
//                 <textarea
//                     placeholder="Title..."
//                     value={formData.curateTitle2 || ""}
//                     onChange={(e) => handleChange("curateTitle2", e.target.value)}
//                     onFocus={() => setActiveField("curateTitle2")}
//                     onBlur={() => setActiveField(null)}
//                     maxLength={50}
//                     className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
//                     w-full resize-none leading-tight overflow-hidden
//                     border border-transparent focus:ring-0
//                     focus:border-black transition-all duration-300"
//                   />

//                   {activeField === "curateTitle2" && (
//                     <p className="text-xs text-gray-500">
//                       {(formData.curateTitle2 || "").length}/50
//                     </p>
//                   )}

//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc2 || ""}
//                     onChange={(e) => handleChange("curateDesc2", e.target.value)}
//                     onFocus={() => setActiveField("curateDesc2")}
//                     onBlur={() => setActiveField(null)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
//                     w-full resize-none
//                     border border-transparent focus:ring-0
//                     focus:border-black transition-all duration-300"
//                   />

//                   {activeField === "curateDesc2" && (
//                     <p className="text-xs text-gray-500 text-right">
//                       {(formData.curateDesc2 || "").length}/200
//                     </p>
//                   )}
//               </div>

//               <div className="max-w-[285px] w-full self-end mr-12">
//                 <textarea
//                   placeholder="Title..."
//                   value={formData.curateTitle3 || ""}
//                   onChange={(e) => handleChange("curateTitle3", e.target.value)}
//                   onFocus={() => setActiveField("curateTitle3")}
//                   onBlur={() => setActiveField(null)}
//                   maxLength={50}
//                   className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
//                   w-full resize-none leading-tight overflow-hidden
//                   border border-transparent focus:ring-0
//                   focus:border-black transition-all duration-300"
//                 />

//                 {activeField === "curateTitle3" && (
//                   <p className="text-xs text-gray-500">
//                     {(formData.curateTitle3 || "").length}/50
//                   </p>
//                 )}
//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc3 || ""}
//                     onChange={(e) => handleChange("curateDesc3", e.target.value)}
//                     onFocus={() => setActiveField("curateDesc3")}
//                     onBlur={() => setActiveField(null)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
//                     w-full resize-none focus:ring-0
//                     border border-transparent
//                     focus:border-black transition-all duration-300"
//                   />

//                   {activeField === "curateDesc3" && (
//                     <p className="text-xs text-gray-500 text-right">
//                       {(formData.curateDesc3 || "").length}/200
//                     </p>
//                   )}
//               </div>

//               <div className="max-w-[285px] self-start">
//                 <textarea
//                   placeholder="Title..."
//                   value={formData.curateTitle4 || ""}
//                   onChange={(e) => handleChange("curateTitle4", e.target.value)}
//                   onFocus={() => setActiveField("curateTitle4")}
//                   onBlur={() => setActiveField(null)}
//                   maxLength={50}
//                   className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
//                   w-full resize-none leading-tight overflow-hidden
//                   border border-transparent focus:ring-0
//                   focus:border-black transition-all duration-300"
//                 />

//                 {activeField === "curateTitle4" && (
//                   <p className="text-xs text-gray-500">
//                     {(formData.curateTitle4 || "").length}/50
//                   </p>
//                 )}

//                 <textarea
//                   placeholder="Start Writing..."
//                   value={formData.curateDesc4 || ""}
//                   onChange={(e) => handleChange("curateDesc4", e.target.value)}
//                   onFocus={() => setActiveField("curateDesc4")}
//                   onBlur={() => setActiveField(null)}
//                   maxLength={200}
//                   rows={4}
//                   className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
//                   w-full resize-none focus:ring-0
//                   border border-transparent
//                   focus:border-black transition-all duration-300"
//                 />

//                 {activeField === "curateDesc4" && (
//                   <p className="text-xs text-gray-500 text-right">
//                     {(formData.curateDesc4 || "").length}/200
//                   </p>
//                 )}
//               </div>

//               <div className="max-w-[285px] w-full self-end mr-5">
//               <textarea
//                 placeholder="Title..."
//                 value={formData.curateTitle5 || ""}
//                 onChange={(e) => handleChange("curateTitle5", e.target.value)}
//                 onFocus={() => setActiveField("curateTitle5")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={50}
//                 className="PlayfairDisplay text-xl text-gray-800 bg-transparent outline-none 
//                 w-full resize-none leading-tight overflow-hidden
//                 border border-transparent focus:ring-0
//                 focus:border-black transition-all duration-300"
//               />

//               {activeField === "curateTitle5" && (
//                 <p className="text-xs text-gray-500">
//                   {(formData.curateTitle5 || "").length}/50
//                 </p>
//               )}

//               <textarea
//                 placeholder="Start Writing..."
//                 value={formData.curateDesc5 || ""}
//                 onChange={(e) => handleChange("curateDesc5", e.target.value)}
//                 onFocus={() => setActiveField("curateDesc5")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={200}
//                 rows={4}
//                 className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none 
//                 w-full resize-none
//                 border border-transparent focus:ring-0
//                 focus:border-black transition-all duration-300"
//               />

//               {activeField === "curateDesc5" && (
//                 <p className="text-xs text-gray-500 text-right">
//                   {(formData.curateDesc5 || "").length}/200
//                 </p>
//               )}
//             </div>
//             </div>
//           </div>

//           <div className="absolute -bottom-12 left-0 w-full text-center">
//             <a
//               href="https://zorbastays.com/"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <span className="text-[15px] tracking-[0.1em] text-gray-500">
//                 www.zorbastays.com
//               </span>
//             </a>
//           </div>

//         </div>
//       </div>

//       {/* PAGE 5 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12 ">
//       <div className="w-full h-full flex flex-col relative">
        
//         <div className="absolute -top-12 left-6 w-[1px] h-[220px] bg-gray-400"></div>

//         <div className="flex flex-col items-end z-10 mt-24">
//         <input
//           type="text"
//           placeholder="A private pool..."
//           value={formData.poolTitle || ""}
//           onChange={(e) => handleChange("poolTitle", e.target.value)}
//           onFocus={() => setActiveField("poolTitle")}
//           onBlur={() => setActiveField(null)}
//           maxLength={30}
//           className="waterfall text-7xl text-gray-900 bg-transparent outline-none text-right max-w-[90%]
//           border border-transparent focus:ring-0
//           focus:border-black transition-all duration-300"
//         />

//         {activeField === "poolTitle" && (
//           <p className="text-xs text-gray-500">
//             {(formData.poolTitle || "").length}/30
//           </p>
//         )}

//       </div>

//         <div className="w-full flex flex-row space-x-4">

//           <div className="flex flex-col space-y-4 w-[65%]">

//             <div
//               className="aspect-[16/12] border-2 border-gray-300 cursor-pointer overflow-hidden relative"
//               onClick={() => openFilePicker("page5_img1")}
//             >
//               {images.page5_img1 && (
//                   <img alt="img" src={images.page5_img1} className="w-full h-full object-cover" />
//                 )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page5_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page5_img1")}
//                 className="hidden"
//               />

//             </div>

//             <div
//               className="aspect-[16/12] border-2 border-gray-300 cursor-pointer overflow-hidden relative"
//               onClick={() => openFilePicker("page5_img2")}
//             >
//               {images.page5_img2 && (
//                   <img alt="img" src={images.page5_img2} className="w-full h-full object-cover" />
//                 )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page5_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page5_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//           <div
//             className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden relative h-[400px]"
//             onClick={() => openFilePicker("page5_img3")}
//           >
//             {images.page5_img3 && (
//               <img alt="img" src={images.page5_img3} className="w-full h-full object-cover" />
//             )}
//               <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                 <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
//                   <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                   <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                   <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                   <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                   <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                 </svg>
//                 <span className="mt-2">Add Only Webp img</span>
//               </div>

//             <input
//               type="file"
//               accept="image/webp"
//               ref={(el) => (fileInputRefs.current["page5_img3"] = el)}
//               onChange={(e) => handleImageUpload(e, "page5_img3")}
//               className="hidden"
//             />
//           </div>

//         </div>

//         <div className="absolute -bottom-40 w-full flex justify-center items-center space-x-4">
//           <div className="w-12 h-[1px] bg-gray-400"></div>

//             <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
//                 <img
//                 src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
//                 alt="logo"
//                 className="w-8 h-5 brightness-0"
//                 />
//             </div>

//             <div className="w-12 h-[1px] bg-gray-400"></div>
//         </div>

//       </div>
//       </div>

//       {/* PAGE 6 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12 overflow-hidden">

//         <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-5 pointer-events-none translate-x-5 -translate-y-5">
//           <img src="https://zorbastays.com/android-chrome-512x512.png" alt="img" 
//                 className="w-full h-full object-contain grayscale"/>
//         </div>

//         <div className="ml-10 mt-6 flex flex-col">
//           <input
//             type="text"
//             placeholder="The"
//             value={formData.theTitle || ""}
//             onChange={(e) => handleChange("theTitle", e.target.value)}
//             onFocus={() => setActiveField("theTitle")}
//             onBlur={() => setActiveField(null)}
//             maxLength={20}
//             className="text-3xl italic font-serif text-gray-700 bg-transparent outline-none max-w-[60%]
//             border border-transparent focus:ring-0
//             focus:border-black transition-all duration-300"
//           />

//           {activeField === "theTitle" && (
//             <p className="text-xs text-gray-500">
//               {(formData.theTitle || "").length}/20
//             </p>
//           )}

//           <input
//             type="text"
//             placeholder="Living"
//             value={formData.livingTitle || ""}
//             onChange={(e) => handleChange("livingTitle", e.target.value)}
//             onFocus={() => setActiveField("livingTitle")}
//             onBlur={() => setActiveField(null)}
//             maxLength={25}
//             className="text-5xl PlayfairDisplay tracking-widest text-gray-800 uppercase bg-transparent outline-none max-w-[90%]
//             border border-transparent focus:ring-0
//             focus:border-black transition-all duration-300"
//           />

//           {activeField === "livingTitle" && (
//             <p className="text-xs text-gray-500">
//               {(formData.livingTitle || "").length}/25
//             </p>
//           )}
//       </div>

//         <div className="montserrat ml-10 mt-3 max-w-[620px] text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">

//         <div>
//           <textarea
//             placeholder="Start Writing..."
//             value={formData.livingDesc1 || ""}
//             onChange={(e) => handleChange("livingDesc1", e.target.value)}
//             onFocus={() => setActiveField("livingDesc1")}
//             onBlur={() => setActiveField(null)}
//             maxLength={400}
//             rows={6}
//             className="w-full bg-transparent outline-none resize-none p-2
//             border border-transparent focus:ring-0
//             focus:border-black transition-all duration-300"
//           />

//           {activeField === "livingDesc1" && (
//             <p className="text-xs text-gray-500 text-right">
//               {(formData.livingDesc1 || "").length}/400
//             </p>
//           )}

//         </div>

//         <div>
//           <textarea
//             placeholder="Start Writing..."
//             value={formData.livingDesc2 || ""}
//             onChange={(e) => handleChange("livingDesc2", e.target.value)}
//             onFocus={() => setActiveField("livingDesc2")}
//             onBlur={() => setActiveField(null)}
//             maxLength={400}
//             rows={6}
//             className="w-full bg-transparent outline-none resize-none p-2
//             border border-transparent focus:ring-0
//             focus:border-black transition-all duration-300"
//           />

//           {activeField === "livingDesc2" && (
//             <p className="text-xs text-gray-500 text-right">
//               {(formData.livingDesc2 || "").length}/400
//             </p>
//           )}
//           </div>

//       </div>


//         <div
//           className="absolute left-12 right-12 bottom-20 h-[460px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//           onClick={() => openFilePicker("page6")}
//         >
//           {images.page6 ? (
//             <img
//               src={images.page6}
//               alt="Uploaded"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500">
//               <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                 <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                 <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                 <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//               </svg>

//               <span className="mt-2">Add Only Webp img</span>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="image/webp"
//             ref={(el) => (fileInputRefs.current["page6"] = el)}
//             onChange={(e) => handleImageUpload(e, "page6")}
//             className="hidden"
//           />
//         </div>
//         <div className="absolute -bottom-16 left-12 flex gap-6">
//            <div className="w-[1px] h-36 bg-gray-400"></div>
//             <div className="w-[1px] h-36 bg-gray-400"></div>
//         </div>

//       </div>

//       {/* PAGE 7 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="absolute top-0 right-12 z-20 flex flex-col items-end">
//             <input
//               type="text"
//               placeholder="Kitchen & Dining "
//               value={formData.kitchenTitle || ""}
//               onChange={(e) => handleChange("kitchenTitle", e.target.value)}
//               onFocus={() => setActiveField("kitchenTitle")}
//               onBlur={() => setActiveField(null)}
//               maxLength={25}
//               className="waterfall italic text-7xl drop-shadow-sm bg-transparent outline-none text-right max-w-[80%]
//               border border-transparent focus:ring-0
//               focus:border-black transition-all duration-300"
//             />

//             {activeField === "kitchenTitle" && (
//               <p className="text-xs text-gray-500">
//                 {(formData.kitchenTitle || "").length}/25
//               </p>
//             )}
//           </div>


//           <div className="flex flex-col space-y-6 w-full pt-20">

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page7_img1")}
//             >
//               {images.page7_img1 && (
//                 <img alt="img" src={images.page7_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page7_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page7_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page7_img2")}
//             >
//               {images.page7_img2 && (
//                 <img alt="img" src={images.page7_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page7_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page7_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 8 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col px-12 pt-0 relative">
//           <div className="mb-8 ml-5 flex flex-col">
//             <input
//               type="text"
//               placeholder="The"
//               value={formData.TheBedTitle || ""}
//               onChange={(e) => handleChange("TheBedTitle", e.target.value)}
//               onFocus={() => setActiveField("TheBedTitle")}
//               onBlur={() => setActiveField(null)}
//               maxLength={20}
//               className="text-3xl font-serif italic text-gray-800 leading-tight mt-2 bg-transparent outline-none w-fit
//               border border-transparent focus:ring-0
//               focus:border-black transition-all duration-300"
//             />

//             {activeField === "TheBedTitle" && (
//               <p className="text-xs text-gray-500">
//                 {(formData.TheBedTitle || "").length}/20
//               </p>
//             )}

//             <input
//               type="text"
//               placeholder="BEDROOMS"
//               value={formData.bedroomTitle || ""}
//               onChange={(e) => handleChange("bedroomTitle", e.target.value)}
//               onFocus={() => setActiveField("bedroomTitle")}
//               onBlur={() => setActiveField(null)}
//               maxLength={25}
//               className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2 bg-transparent outline-none w-fit
//               border border-transparent focus:ring-0
//               focus:border-black transition-all duration-300"
//             />

//             {activeField === "bedroomTitle" && (
//               <p className="text-xs text-gray-500">
//                 {(formData.bedroomTitle || "").length}/25
//               </p>
//             )}
//           </div>

//           <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
//             <div>
//               <textarea
//                 placeholder="Start Writing..."
//                 value={formData.BedDesc1 || ""}
//                 onChange={(e) => handleChange("BedDesc1", e.target.value)}
//                 onFocus={() => setActiveField("BedDesc1")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={410}
//                 rows={6}
//                 className="w-full bg-transparent outline-none resize-none p-2
//                 border border-transparent focus:ring-0
//                 focus:border-black transition-all duration-300"
//               />

//               {activeField === "BedDesc1" && (
//                 <p className="text-xs text-gray-500 text-right">
//                   {(formData.BedDesc1 || "").length}/410
//                 </p>
//               )}
//             </div>

//             <div>
//               <textarea
//                   placeholder="Start Writing..."
//                   value={formData.BedDesc2 || ""}
//                   onChange={(e) => handleChange("BedDesc2", e.target.value)}
//                   onFocus={() => setActiveField("BedDesc2")}
//                   onBlur={() => setActiveField(null)}
//                   maxLength={350}
//                   rows={5}
//                   className="w-full bg-transparent outline-none resize-none p-2
//                   border border-transparent focus:ring-0
//                   focus:border-black transition-all duration-300"
//                 />

//                 {activeField === "BedDesc2" && (
//                   <p className="text-xs text-gray-500 text-right">
//                     {(formData.BedDesc2 || "").length}/350
//                   </p>
//                 )}
//               </div>

//           </div>

//           <div
//             className="montserrat flex flex-col space-y-4 text-gray-800 tracking-widest text-[14.5px] text-justify leading-relaxed"
//             style={{ wordSpacing: "1px" }}
//           >
//           </div>
          

//           <div className="mt-5 w-full overflow-hidden border-2 border-gray-300 h-[450px] cursor-pointer"
//            onClick={() => openFilePicker("page8")}
//           >
//           {images.page8 ? (
//             <img
//               src={images.page8}
//               alt="Uploaded"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500">
//               <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                 <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                 <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                 <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//               </svg>

//               <span className="mt-2">Add Only Webp img</span>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="image/webp"
//             ref={(el) => (fileInputRefs.current["page8"] = el)}
//             onChange={(e) => handleImageUpload(e, "page8")}
//             className="hidden"
//           />

//           </div>

//           <div className="absolute -bottom-12 left-0 w-full flex justify-center items-center space-x-4">

//             <div className="w-12 h-[1px] bg-gray-400"></div>

//             <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
//               <img
//                 src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
//                 alt="Logo"
//                 className="w-7 h-5 brightness-0 opacity-70"
//               />
//             </div>

//             <div className="w-12 h-[1px] bg-gray-400"></div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 9 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page9_img1")}
//             >
//               {images.page9_img1 && (
//                 <img alt="img" src={images.page9_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page9_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page9_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page9_img2")}
//             >
//               {images.page9_img2 && (
//                   <img alt="img" src={images.page9_img2} className="w-full h-full object-cover" />
//                 )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page9_img2"] = el)}
//                  onChange={(e) => handleImageUpload(e, "page9_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 10 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page10_img1")}
//             >
//               {images.page10_img1 && (
//                 <img alt="img" src={images.page10_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page10_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page10_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page10_img2")}
//             >
//               {images.page10_img2 && (
//                 <img alt="img" src={images.page10_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page10_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page10_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 11 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page11_img1")}
//             >
//               {images.page11_img1 ? (
//                 <img
//                   src={images.page11_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page11_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page11_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full h-[450px]">

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page11_img2")}
//               >
//                 {images.page11_img2 ? (
//                   <img
//                     src={images.page11_img2}
//                     alt="Bedroom Seating"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page11_img2"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page11_img2")}
//                   className="hidden"
//                 />
//               </div>

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page11_img3")}
//               >
//                 {images.page11_img3 ? (
//                   <img
//                     src={images.page11_img3}
//                     alt="Bedroom Detail"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page11_img3"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page11_img3")}
//                   className="hidden"
//                 />
//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 12 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page12_img1")}
//             >
//               {images.page12_img1 ? (
//                 <img
//                   src={images.page12_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page12_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page12_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full items-start">

//             <div
//               className="flex-1 h-[300px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page12_img2")}
//             >
//               {images.page12_img2 ? (
//                 <img
//                   src={images.page12_img2}
//                   alt="Bedroom Seating"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page12_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page12_img2")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="flex-1 h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page12_img3")}
//             >
//               {images.page12_img3 ? (
//                 <img
//                   src={images.page12_img3}
//                   alt="Bedroom Detail"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page12_img3"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page12_img3")}
//                 className="hidden"
//               />
//             </div>

//           </div>


//           </div>

//         </div>

//       </div>

//       {/* PAGE 13 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page13_img1")}
//             >
//               {images.page13_img1 ? (
//                 <img
//                   src={images.page13_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page13_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page13_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full h-[450px]">

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page13_img2")}
//               >
//                 {images.page13_img2 ? (
//                   <img
//                     src={images.page13_img2}
//                     alt="Bedroom Seating"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page13_img2"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page13_img2")}
//                   className="hidden"
//                 />
//               </div>

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page13_img3")}
//               >
//                 {images.page13_img3 ? (
//                   <img
//                     src={images.page13_img3}
//                     alt="Bedroom Detail"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page13_img3"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page13_img3")}
//                   className="hidden"
//                 />
//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 14 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page14_img1")}
//             >
//               {images.page14_img1 && (
//                 <img alt="img" src={images.page14_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page14_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page14_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page14_img2")}
//             >
//               {images.page14_img2 && (
//                 <img alt="img" src={images.page14_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page14_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page14_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 15 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">
//           <div className="absolute top-0 left-6 z-20 flex items-center w-full">
  
//           <input
//             type="text"
//             placeholder="Common Areas"
//             value={formData.CommonAreas || ""}
//             onChange={(e) => handleChange("CommonAreas", e.target.value)}
//             onFocus={() => setActiveField("CommonAreas")}
//             onBlur={() => setActiveField(null)}
//             maxLength={20}
//             className="text-7xl waterfall italic text-gray-800 pr-6 bg-transparent outline-none 
//             w-auto min-w-[330px] max-w-[800px]
//             border border-transparent focus:ring-0
//             focus:border-black transition-all duration-300"
//             style={{
//               width: `${Math.max(200, (formData.CommonAreas?.length || 15) * 22)}px`
//             }}
//           />

//           {activeField === "CommonAreas" && (
//             <p className="absolute left-40 -bottom-5 text-xs text-gray-500 whitespace-nowrap">
//               {(formData.CommonAreas || "").length}/20
//             </p>
//           )}

//           <div className="flex-1 h-[1px] bg-gray-400"></div>

//         </div>

//           <div className="absolute top-24 left-10 w-[1px] h-[970px] bg-gray-400"></div>

//           <div className="flex flex-col space-y-4 w-full h-[950px] pt-28 pl-16">

//             <div
//               className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page15_img1")}
//             >
//               {images.page15_img1 ? (
//                 <img
//                   src={images.page15_img1}
//                   alt="Common Area"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page15_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page15_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page15_img2")}
//             >
//               {images.page15_img2 ? (
//                 <img
//                   src={images.page15_img2}
//                   alt="Lounge Area"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page15_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page15_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>
//       </div>

//       {/* PAGE 16 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page16_img1")}
//             >
//               {images.page16_img1 && (
//                 <img alt="img" src={images.page16_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page16_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page16_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page16_img2")}
//             >
//               {images.page16_img2 && (
//                 <img alt="img" src={images.page16_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page16_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page16_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 17 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page17_img1")}
//             >
//               {images.page17_img1 && (
//                 <img alt="img" src={images.page17_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page17_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page17_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page17_img2")}
//             >
//               {images.page17_img2 && (
//                 <img alt="img" src={images.page17_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page17_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page17_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 18 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page18_img1")}
//             >
//               {images.page18_img1 ? (
//                 <img
//                   src={images.page18_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page18_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page18_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full items-start">

//             <div
//               className="flex-1 h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page18_img2")}
//             >
//               {images.page18_img2 ? (
//                 <img
//                   src={images.page18_img2}
//                   alt="Bedroom Seating"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page18_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page18_img2")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="flex-1 h-[300px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page18_img3")}
//             >
//               {images.page18_img3 ? (
//                 <img
//                   src={images.page18_img3}
//                   alt="Bedroom Detail"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page18_img3"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page18_img3")}
//                 className="hidden"
//               />
//             </div>

//           </div>


//           </div>

//         </div>

//       </div>

//       {/* PAGE 19 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page19_img1")}
//             >
//               {images.page19_img1 && (
//                 <img alt="img" src={images.page19_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page19_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page19_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page19_img2")}
//             >
//               {images.page19_img2 && (
//                 <img alt="img" src={images.page19_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page19_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page19_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 20 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page20_img1")}
//             >
//               {images.page20_img1 && (
//                 <img alt="img" src={images.page20_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page20_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page20_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page20_img2")}
//             >
//               {images.page20_img2 && (
//                 <img alt="img" src={images.page20_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page20_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page20_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 21 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col px-12 pt-16 relative">

//           <div className="mb-12">
//             <input
//               type="text"
//               placeholder="Feel Every Destination"
//               value={formData.Destination || ""}
//               onChange={(e) => handleChange("Destination", e.target.value)}
//               onFocus={() => setActiveField("Destination")}
//               onBlur={() => setActiveField(null)}
//               maxLength={30}
//               className="text-4xl PlayfairDisplay text-gray-800 bg-transparent outline-none
//               border border-transparent focus:ring-0 
//               focus:border-black transition-all duration-300"
//             />

//             {activeField === "Destination" && (
//               <p className="text-xs text-gray-500">
//                 {(formData.Destination || "").length}/30
//               </p>
//             )}

//             <textarea
//               placeholder="Start Writing..."
//               value={formData.DestinationDesc || ""}
//               onChange={(e) => handleChange("DestinationDesc", e.target.value)}
//               onFocus={() => setActiveField("DestinationDesc")}
//               onBlur={() => setActiveField(null)}
//               maxLength={500}
//               rows={7}
//               className="w-full bg-transparent outline-none resize-none p-2
//               border border-transparent focus:ring-0 mt-5
//               focus:border-black transition-all duration-300"
//             />

//             {activeField === "DestinationDesc" && (
//               <p className="text-xs text-gray-500 text-right">
//                 {(formData.DestinationDesc || "").length}/500
//               </p>
//             )}

//             <div
//               className="relative w-full h-40 mt-5 overflow-hidden rounded-sm bg-cover bg-center flex flex-col items-center justify-center gap-3"
//               style={{ backgroundImage: "url('../assets/03.jpg')" }}
//             >
//               <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>

//               <div className="relative z-10 w-[80%] text-center">
//                 <input
//                   type="text"
//                   placeholder="Check Travel Guide for Your Stay"
//                   value={formData.travelTitle || ""}
//                   onChange={(e) => handleChange("travelTitle", e.target.value)}
//                   onFocus={() => setActiveField("travelTitle")}
//                   onBlur={() => setActiveField(null)}
//                   maxLength={50}
//                   className="text-2xl font-bold text-gray-800 bg-transparent outline-none text-center w-full
//                   border border-transparent focus:ring-0
//                   focus:border-black transition-all duration-300"
//                 />

//                 {activeField === "travelTitle" && (
//                   <p className="text-xs text-gray-500 mt-1">
//                     {(formData.travelTitle || "").length}/50
//                   </p>
//                 )}
//               </div>

//               <div className="relative z-10 w-auto text-center">
//                 <input
//                   type="text"
//                   placeholder="Add link"
//                   value={formData.travelLink || ""}
//                   onChange={(e) => handleChange("travelLink", e.target.value)}
//                   onFocus={() => setActiveField("travelLink")}
//                   onBlur={() => setActiveField(null)}
//                   className="text-sm px-3 py-1 bg-black text-white text-center print:hidden
//                   border border-transparent focus:ring-0
//                   focus:border-white transition-all duration-300 outline-none"
//                 />

//                 <p className="hidden print:block text-sm px-3 py-1 bg-black text-white text-center">
//                   {formData.travelLink || "Add Link"}
//                 </p>
//               </div>

//             </div>

//           </div>

//           <div>
//             <input
//               type="text"
//               placeholder="Concierge at Your Service"
//               value={formData.Service || ""}
//               onChange={(e) => handleChange("Service", e.target.value)}
//               onFocus={() => setActiveField("Service")}
//               onBlur={() => setActiveField(null)}
//               maxLength={30}
//               className="text-4xl PlayfairDisplay text-gray-800 bg-transparent outline-none w-full
//               border border-transparent focus:ring-0
//               focus:border-black transition-all duration-300"
//             />

//             {activeField === "Service" && (
//               <p className="text-xs text-gray-500">
//                 {(formData.Service || "").length}/30
//               </p>
//             )}

//             <textarea
//               placeholder="Start Writing..."
//               value={formData.ServiceDesc || ""}
//               onChange={(e) => handleChange("ServiceDesc", e.target.value)}
//               onFocus={() => setActiveField("ServiceDesc")}
//               onBlur={() => setActiveField(null)}
//               maxLength={500}
//               rows={7}
//               className="w-full bg-transparent outline-none resize-none p-2
//               border border-transparent focus:ring-0 mt-5
//               focus:border-black transition-all duration-300"
//             />

//             {activeField === "ServiceDesc" && (
//               <p className="text-xs text-gray-500 text-right">
//                 {(formData.ServiceDesc || "").length}/500
//               </p>
//             )}

//             <div
//               className="relative w-full h-40 mt-5 overflow-hidden rounded-sm bg-cover bg-top flex flex-col items-center justify-center gap-3"
//               style={{ backgroundImage: "url('../assets/03.jpg')" }}
//             >
//               <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>

//               <div className="relative z-10 w-[80%] text-center">
//                 <input
//                     type="text"
//                     placeholder="Explore Concierge Services"
//                     value={formData.conciergeTitle || ""}
//                     onChange={(e) => handleChange("conciergeTitle", e.target.value)}
//                     onFocus={() => setActiveField("conciergeTitle")}
//                     onBlur={() => setActiveField(null)}
//                     maxLength={50}
//                     className="text-2xl font-bold text-gray-800 bg-transparent outline-none text-center w-full
//                     border border-transparent focus:ring-0
//                     focus:border-black transition-all duration-300"
//                   />

//                   {activeField === "conciergeTitle" && (
//                     <p className="text-xs text-gray-500 mt-1">
//                       {(formData.conciergeTitle || "").length}/50
//                     </p>
//                   )}

//               </div>

//               <div className="relative z-10 w-auto text-center">
//                 <input
//                   type="text"
//                   placeholder="Add link"
//                   value={formData.conciergeLink || ""}
//                   onChange={(e) => handleChange("conciergeLink", e.target.value)}
//                   onFocus={() => setActiveField("conciergeLink")}
//                   onBlur={() => setActiveField(null)}
//                   className="text-sm px-3 py-1 bg-black text-white text-center print:hidden
//                   border border-transparent focus:ring-0
//                   focus:border-white transition-all duration-300 outline-none"
//                 />

//                 <p className="hidden print:block text-sm px-3 py-1 bg-black text-white text-center">
//                   {formData.conciergeLink || "Add Link"}
//                 </p>

//               </div>

//             </div>


//           </div>

//         </div>

//       </div>

//       {/* PAGE 22 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="absolute top-10 right-12 z-20 flex items-center justify-end w-full">
//             <div className="flex-1 h-[1px] bg-gray-400"></div>
//             <span className="waterfall italic text-7xl text-gray-800 pl-6">
//               About Zorba
//             </span>
//           </div>

//           <div className="absolute top-32 -bottom-12 right-12 w-[1.5px] bg-gray-400"></div>

//           <div className="flex flex-col justify-center h-full max-w-[95%] pr-16 pl-8 pt-96">

//             <input
//                 type="text"
//                 placeholder="Find your self in nature."
//                 value={formData.nature || ""}
//                 onChange={(e) => handleChange("nature", e.target.value)}
//                 onFocus={() => setActiveField("nature")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={30}
//                 className="text-4xl PlayfairDisplay text-gray-800 mb-1 bg-transparent outline-none
//                 border border-transparent focus:ring-0
//                 focus:border-black transition-all duration-300"
//               />

//               {activeField === "nature" && (
//                 <p className="text-xs text-gray-500">
//                   {(formData.nature || "").length}/30
//                 </p>
//               )}
//             <div
//               className="montserrat flex flex-col space-y-3 text-gray-800 text-[15px] tracking-widest text-justify"
//               style={{ wordSpacing: "1px" }}
//             >
//               <textarea
//                 placeholder="Start Writing..."
//                 value={formData.natureDesc1 || ""}
//                 onChange={(e) => handleChange("natureDesc1", e.target.value)}
//                 onFocus={() => setActiveField("natureDesc1")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={400}
//                 rows={8}
//                 className="w-full bg-transparent outline-none resize-none p-2
//                 border border-transparent focus:ring-0 mt-3
//                 focus:border-black transition-all duration-300"
//               />

//               {activeField === "natureDesc1" && (
//                 <p className="text-xs text-gray-500 text-right">
//                   {(formData.natureDesc1 || "").length}/400
//                 </p>
//               )}

//               <textarea
//                 placeholder="Start Writing..."
//                 value={formData.natureDesc2 || ""}
//                 onChange={(e) => handleChange("natureDesc2", e.target.value)}
//                 onFocus={() => setActiveField("natureDesc2")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={400}
//                 rows={6}
//                 className="w-full bg-transparent outline-none resize-none p-2
//                 border border-transparent focus:ring-0
//                 focus:border-black transition-all duration-300"
//               />

//               {activeField === "natureDesc2" && (
//                 <p className="text-xs text-gray-500 text-right">
//                   {(formData.natureDesc2 || "").length}/400
//                 </p>
//               )}

//               <textarea
//                 placeholder="Start Writing..."
//                 value={formData.natureDesc3 || ""}
//                 onChange={(e) => handleChange("natureDesc3", e.target.value)}
//                 onFocus={() => setActiveField("natureDesc3")}
//                 onBlur={() => setActiveField(null)}
//                 maxLength={300}
//                 rows={7}
//                 className="w-full bg-transparent outline-none resize-none p-2
//                 border border-transparent focus:ring-0
//                 focus:border-black transition-all duration-300"
//               />

//               {activeField === "natureDesc3" && (
//                 <p className="text-xs text-gray-500 text-right">
//                   {(formData.natureDesc3 || "").length}/300
//                 </p>
//               )}

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 23 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col justify-between items-center py-24 px-12">

//           <div className="flex flex-col items-center mt-60">
//             <img
//               src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public"
//               alt="Zorba Stays"
//               className="h-44 w-auto object-contain brightness-0"
//             />
//           </div>

//           <div className="absolute bottom-3 items-center space-y-32">

//             <div className="text-center">
//               <span className="waterfall text-7xl block">
//                 Indulge in the extraordinary;
//               </span>
//               <span className="waterfall text-6xl block">
//                 life's too short for ordinary
//               </span>
//             </div>

//             <div className="flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">

//               <a href="https://zorbastays.com/" target="_blank" rel="noopener noreferrer">
//                 <span>www.zorbastays.com</span>
//               </a>

//               <span className="h-3 w-[1px] bg-gray-400"></span>

//               <a href="mailto:info@zorbastays.com">
//                 <span>info@zorbastays.com</span>
//               </a>

//               <span className="h-3 w-[1px] bg-gray-400"></span>

//               <span>63552-31066, 98750-28066</span>

//             </div>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default BrochureElementor;










// import React, { useState, useRef } from "react";

// const BrochureElementor = () => {
//   const [images, setImages] = useState({});
//   const fileInputRefs = useRef({});

//   const handleImageUpload = (e, key) => {
//   const file = e.target.files[0];

//   if (file && file.type === "image/webp") {
//     setImages((prev) => ({
//       ...prev,
//       [key]: URL.createObjectURL(file),
//     }));
//   } else {
//     alert("Only .webp images are allowed");
//   }
// };

// const openFilePicker = (key) => {
//   if (fileInputRefs.current[key]) {
//     fileInputRefs.current[key].click();
//   }
// };

// // count
// const [formData, setFormData] = useState({

// });

// const [typingField, setTypingField] = useState(null);
// const typingTimeout = useRef(null);

// const handleTyping = (field, value) => {
//   setFormData((prev) => ({
//     ...prev,
//     [field]: value,
//   }));

//   setTypingField(field);

//   clearTimeout(typingTimeout.current);

//   typingTimeout.current = setTimeout(() => {
//     setTypingField(null);
//   }, 1000);
// };




//   return (
//     <div className="bg-white min-h-screen flex flex-col items-center gap-5 py-10 print:gap-0 print:py-0 print:bg-[#f8f7f6]">

//       <style
//         dangerouslySetInnerHTML={{
//           __html: `
//             @page {
//               size: A4 portrait;
//               margin: 0;
//             }

//             @media print {
//               html, body {
//                 width: 210mm;
//                 margin: 0;
//                 padding: 0;
//                 height: auto !important;
//                 -webkit-print-color-adjust: exact;
//                 print-color-adjust: exact;
//               }

//               body {
//                 zoom: 100%;
//               }

//               .print-page {
//                 width: 210mm !important;
//                 min-height: 297mm !important;
//                 page-break-after: always;
//                 break-after: page;
//                 page-break-inside: avoid;
//                 break-inside: avoid;
//                 margin: 0 !important;
//               }

//               .print-page:last-of-type {
//                 page-break-after: auto !important;
//                 break-after: auto !important;
//               }

//               .shadow-md {
//                 box-shadow: none !important;
//               }
//             }
//           `,
//         }}
//       />

//       {/* PAGE 1 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative flex flex-col items-center p-12">

//         <div className="absolute top-0 left-12 w-[1px] h-80 bg-gray-400"></div>
//         <div className="absolute top-0 left-20 w-[1px] h-60 bg-gray-400"></div>

//         <div className="mt-8 flex flex-col items-center">
//           <img
//             src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9fc19416-6ee2-42fd-bc5a-4f0b5dc29800/public"
//             alt="House of Basho"
//             className="h-28 w-auto object-contain"
//           />
//         </div>
//         <div className="mt-20 text-center">
//           <input
//             type="text"
//             placeholder="The Villa Name"
//             value={formData.villaName}
//             onChange={(e) => handleTyping("villaName", e.target.value)}
//             maxLength={30}
//             className="text-4xl PlayfairDisplay text-gray-800 tracking-wide bg-transparent 
//             hover:border hover:border-gray-400 transition-all text-center focus:border-black outline-none duration-300 focus:ring-0 focus:outline-none"
//           />

//           {typingField === "villaName" && (
//             <p className="text-xs text-gray-500 mt-1">{formData.villaName.length}/30</p>
//           )}

//         </div>

//         <div className="mt-20 w-full relative group px-4">
//           <div className="relative">
//             <input
//                 type="text"
//                 placeholder="ENTER TEXT..."
//                 value={formData.topText}
//                 onChange={(e) => handleTyping("topText", e.target.value)}
//                 maxLength={75}
//                 className="montserrat w-full py-2 pl-2 pr-4 text-xs tracking-widest uppercase text-right
//                 outline-none focus:border-gray-800 transition-colors duration-300 bg-transparent
//                 hover:border hover:border-gray-400 focus:ring-0 focus:outline-none"
//               />

//               {typingField === "topText" && (
//                 <p className="text-[10px] text-gray-500 text-right">{formData.topText.length}/75</p>
//               )}

//           </div>

//           <div
//             className="w-full aspect-[4/3] bg-transparent overflow-hidden cursor-pointer border-2 border-gray-300"
//             onClick={() => openFilePicker("page1")}
//             >
//             {images.page1 ? (
//                 <img
//                 src={images.page1}
//                 alt="Uploaded"
//                 className="w-full h-full object-cover"
//                 />
//             ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                 <svg
//                         width="60" height="60" viewBox="0 0 24 24" fill="none" className="mb-2" >
//                     <rect
//                         x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5" />
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black" />
//                     <path
//                         d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5" />
//                     <circle
//                         cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path
//                         d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5" />
//                 </svg>

//                 <span>Add Only Webp img</span>

//                 </div>
//             )}
//             <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page1")}
//                 className="hidden"
//             />
//             </div>
//             <div className="absolute -mt-2 right-0 transform z-10 w-full">
//               <input
//                 type="text"
//                 placeholder="Add Location..."
//                 value={formData.location}
//                 onChange={(e) => handleTyping("location", e.target.value)}
//                 maxLength={25}
//                 className="w-full mx-auto windsong italic text-5xl text-gray-900 bg-transparent
//                     border-none focus:outline-none focus:ring-2 focus:ring-gray-200 rounded text-right"
//               />

//               {typingField === "location" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.location.length}/25</p>
//               )}

//             </div>
//         </div>

//         <div className="montserrat absolute bottom-3">
//           <div className="flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">

//             <a href="https://zorbastays.com/" target="_blank" rel="noopener noreferrer">
//               <span>www.zorbastays.com</span>
//             </a>

//             <span className="h-3 w-[1px] bg-gray-400"></span>

//             <a href="mailto:info@zorbastays.com">
//               <span>info@zorbastays.com</span>
//             </a>

//             <span className="h-3 w-[1px] bg-gray-400"></span>

//             <span>63552-31066, 98750-28066</span>

//           </div>
//         </div>

//       </div>

//       {/* PAGE 2 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-16">

//         <div>
//             <p className="text-3xl font-serif italic text-gray-800">The</p>
//             <h2 className="text-5xl PlayfairDisplay tracking-widest text-gray-800 uppercase mt-2">
//             AMENITIES
//             </h2>
//         </div>

//         <div className="montserrat absolute bottom-3 left-1/2 transform -translate-x-1/2">
//             <div className="flex justify-center items-center space-x-4">
//             <div className="w-12 h-[1px] bg-gray-400"></div>

//             <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
//                 <img
//                 src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
//                 alt="logo"
//                 className="w-8 h-5 brightness-0"
//                 />
//             </div>

//             <div className="w-12 h-[1px] bg-gray-400"></div>
//             </div>
//         </div>

//       </div>

//       {/* PAGE 3 */}
//       <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">

//         <div className="mb-8 ml-5">
//             <h1 className="text-3xl font-serif italic text-gray-800 leading-tight">
//             The
//             </h1>
//             <h2 className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2">
//             Villa
//             </h2>
//         </div>
//         <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
//           <div>
//             <textarea
//                 placeholder="Start Writing..."
//                 value={formData.villaDesc1}
//                 onChange={(e) => handleTyping("villaDesc1", e.target.value)}
//                 maxLength={500}
//                 rows={6}
//                 className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//               />

//               {typingField === "villaDesc1" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.villaDesc1.length}/500</p>
//               )}

//           </div>

//           <div>
//             <textarea
//                 placeholder="Start Writing..."
//                 value={formData.villaDesc2}
//                 onChange={(e) => handleTyping("villaDesc2", e.target.value)}
//                 maxLength={400}
//                 rows={5}
//                 className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//               />

//               {typingField === "villaDesc2" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.villaDesc2.length}/400</p>
//               )}
//             </div>

//         </div>

//         <div
//           className="absolute left-12 right-12 h-[430px] z-20 bottom-[130px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//           onClick={() => openFilePicker("page3")}
//         >
//           {images.page3 ? (
//             <img
//               src={images.page3}
//               alt="Uploaded"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500">
//               <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                 <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                 <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                 <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//               </svg>

//               <span className="mt-2">Add Only Webp img</span>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="image/webp"
//             ref={(el) => (fileInputRefs.current["page3"] = el)}
//             onChange={(e) => handleImageUpload(e, "page3")}
//             className="hidden"
//           />
//         </div>


//         <div className="absolute left-8 w-28 h-28 opacity-20 grayscale z-10 bottom-[28px]">
//             <img
//             src="https://zorbastays.com/android-chrome-512x512.png"
//             alt="Logo"
//             className="w-full h-full object-contain"
//             />
//         </div>

//       </div>

//       {/* PAGE 4 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative">
//         <div className="w-full h-full flex flex-col pt-20 px-16 relative">
          
//           <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-20">
//             The way we curate.
//           </h2>

//           <div className="relative w-full flex-1">
            
//             <div className="absolute inset-0 flex justify-center pointer-events-none">
//               <svg
//                 width="600"
//                 height="700"
//                 viewBox="0 0 400 700"
//                 fill="none"
//                 className="opacity-60"
//               >
//                 <path
//                   d="M200 10   
//                     C 560 150, 580 300, 200 310 
//                     C -50 400, 0 420, 360 600"
//                   stroke="#d4dccf"
//                   strokeWidth="6"
//                   fill="transparent"
//                 />
//                 <circle cx="200" cy="10" r="8" fill="#cdd6c8" />
//                 <circle cx="385" cy="100" r="8" fill="#cdd6c8" />
//                 <circle cx="200" cy="310" r="8" fill="#cdd6c8" />
//                 <circle cx="180" cy="510" r="8" fill="#cdd6c8" />
//                 <circle cx="355" cy="600" r="8" fill="#cdd6c8" />
//               </svg>
//             </div>

//             <div className="relative z-10 flex flex-col space-y-3 -mt-10">
//               <div className="max-w-[285px] self-start">
//                 <textarea
//                     placeholder="Title..."
//                     value={formData.curateTitle1}
//                     onChange={(e) => handleTyping("curateTitle1", e.target.value)}
//                     maxLength={50}
//                     className="PlayfairDisplay text-xl text-gray-800 mb-2 bg-transparent outline-none 
//                     w-full hover:border hover:border-gray-400 resize-none leading-tight overflow-hidden"
//                   />

//                   {typingField === "curateTitle1" && (
//                     <p className="text-xs text-gray-500">{formData.curateTitle1.length}/50</p>
//                   )}
//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc1}
//                     onChange={(e) => handleTyping("curateDesc1", e.target.value)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none hover:border hover:border-gray-400 w-full resize-none"
//                   />

//                   {typingField === "curateDesc1" && (
//                     <p className="text-xs text-gray-500 text-right">{formData.curateDesc1.length}/200</p>
//                   )}
//                 </div>

//               <div className="max-w-[280px] self-end mr-20 space-y-3">
//                 <textarea
//                     placeholder="Title..."
//                     value={formData.curateTitle2}
//                     onChange={(e) => handleTyping("curateTitle2", e.target.value)}
//                     maxLength={50}
//                     className="PlayfairDisplay text-xl text-gray-800 mb-2 bg-transparent outline-none 
//                     w-full hover:border hover:border-gray-400 resize-none leading-tight overflow-hidden"
//                   />

//                   {typingField === "curateTitle2" && (
//                     <p className="text-xs text-gray-500">{formData.curateTitle2.length}/50</p>
//                   )}
//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc2}
//                     onChange={(e) => handleTyping("curateDesc2", e.target.value)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none hover:border hover:border-gray-400 w-full resize-none"
//                   />

//                   {typingField === "curateDesc2" && (
//                     <p className="text-xs text-gray-500 text-right">{formData.curateDesc2.length}/200</p>
//                   )}
//                 </div>

//               <div className="max-w-[285px] self-end mr-12">
//                 <textarea
//                     placeholder="Title..."
//                     value={formData.curateTitle3}
//                     onChange={(e) => handleTyping("curateTitle3", e.target.value)}
//                     maxLength={50}
//                     className="PlayfairDisplay text-xl text-gray-800 mb-2 bg-transparent outline-none 
//                     w-full hover:border hover:border-gray-400 resize-none leading-tight overflow-hidden"
//                   />

//                   {typingField === "curateTitle3" && (
//                     <p className="text-xs text-gray-500">{formData.curateTitle3.length}/50</p>
//                   )}
//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc3}
//                     onChange={(e) => handleTyping("curateDesc3", e.target.value)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none hover:border hover:border-gray-400 w-full resize-none"
//                   />

//                   {typingField === "curateDesc3" && (
//                     <p className="text-xs text-gray-500 text-right">{formData.curateDesc3.length}/200</p>
//                   )}

//               </div>

//               <div className="max-w-[285px] self-start">
//                 <textarea
//                     placeholder="Title..."
//                     value={formData.curateTitle4}
//                     onChange={(e) => handleTyping("curateTitle4", e.target.value)}
//                     maxLength={50}
//                     className="PlayfairDisplay text-xl text-gray-800 mb-2 bg-transparent outline-none 
//                     w-full hover:border hover:border-gray-400 resize-none leading-tight overflow-hidden"
//                   />

//                   {typingField === "curateTitle4" && (
//                     <p className="text-xs text-gray-500">{formData.curateTitle4.length}/50</p>
//                   )}
//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc4}
//                     onChange={(e) => handleTyping("curateDesc4", e.target.value)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none hover:border hover:border-gray-400 w-full resize-none"
//                   />

//                   {typingField === "curateDesc4" && (
//                     <p className="text-xs text-gray-500 text-right">{formData.curateDesc4.length}/200</p>
//                   )}

//               </div>

//               <div className="max-w-[285px] self-end mr-5">
//               <textarea
//                     placeholder="Title..."
//                     value={formData.curateTitle5}
//                     onChange={(e) => handleTyping("curateTitle5", e.target.value)}
//                     maxLength={50}
//                     className="PlayfairDisplay text-xl text-gray-800 mb-2 bg-transparent outline-none 
//                     w-full hover:border hover:border-gray-400 resize-none leading-tight overflow-hidden"
//                   />

//                   {typingField === "curateTitle5" && (
//                     <p className="text-xs text-gray-500">{formData.curateTitle5.length}/50</p>
//                   )}
//                   <textarea
//                     placeholder="Start Writing..."
//                     value={formData.curateDesc5}
//                     onChange={(e) => handleTyping("curateDesc5", e.target.value)}
//                     maxLength={200}
//                     rows={4}
//                     className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide bg-transparent outline-none hover:border hover:border-gray-400 w-full resize-none"
//                   />

//                   {typingField === "curateDesc5" && (
//                     <p className="text-xs text-gray-500 text-right">{formData.curateDesc5.length}/200</p>
//                   )}

//             </div>
//             </div>
//           </div>

//           <div className="absolute -bottom-28 left-0 w-full text-center">
//             <a
//               href="https://zorbastays.com/"
//               target="_blank"
//               rel="noopener noreferrer"
//             >
//               <span className="text-[15px] tracking-[0.1em] text-gray-500">
//                 www.zorbastays.com
//               </span>
//             </a>
//           </div>

//         </div>
//       </div>

//       {/* PAGE 5 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12 ">
//       <div className="w-full h-full flex flex-col relative">
        
//         <div className="absolute -top-12 left-6 w-[1px] h-[220px] bg-gray-400"></div>

//         <div className="flex flex-col items-end z-10 mt-24">
//         <input
//           placeholder="A private pool..."
//           value={formData.poolTitle}
//           onChange={(e) => handleTyping("poolTitle", e.target.value)}
//           maxLength={30}
//           className="waterfall text-7xl text-gray-900 bg-transparent outline-none text-right hover:border hover:border-gray-400"
//         />

//         {typingField === "poolTitle" && (
//           <p className="text-xs text-gray-500">{formData.poolTitle.length}/30</p>
//         )}
//       </div>

//         <div className="w-full flex flex-row space-x-4">

//           <div className="flex flex-col space-y-4 w-[65%]">

//             <div
//               className="aspect-[16/12] border-2 border-gray-300 cursor-pointer overflow-hidden relative"
//               onClick={() => openFilePicker("page5_img1")}
//             >
//               {images.page5_img1 && (
//                   <img alt="img" src={images.page5_img1} className="w-full h-full object-cover" />
//                 )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page5_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page5_img1")}
//                 className="hidden"
//               />

//             </div>

//             <div
//               className="aspect-[16/12] border-2 border-gray-300 cursor-pointer overflow-hidden relative"
//               onClick={() => openFilePicker("page5_img2")}
//             >
//               {images.page5_img2 && (
//                   <img alt="img" src={images.page5_img2} className="w-full h-full object-cover" />
//                 )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page5_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page5_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//           <div
//             className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden relative h-[400px]"
//             onClick={() => openFilePicker("page5_img3")}
//           >
//             {images.page5_img3 && (
//               <img alt="img" src={images.page5_img3} className="w-full h-full object-cover" />
//             )}
//               <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                 <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
//                   <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                   <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                   <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                   <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                   <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                 </svg>
//                 <span className="mt-2">Add Only Webp img</span>
//               </div>

//             <input
//               type="file"
//               accept="image/webp"
//               ref={(el) => (fileInputRefs.current["page5_img3"] = el)}
//               onChange={(e) => handleImageUpload(e, "page5_img3")}
//               className="hidden"
//             />
//           </div>

//         </div>

//         <div className="absolute -bottom-44 w-full flex justify-center items-center space-x-4">
//           <div className="w-12 h-[1px] bg-gray-400"></div>

//             <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
//                 <img
//                 src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
//                 alt="logo"
//                 className="w-8 h-5 brightness-0"
//                 />
//             </div>

//             <div className="w-12 h-[1px] bg-gray-400"></div>
//         </div>

//       </div>
//       </div>

//       {/* PAGE 6 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12 overflow-hidden">

//         <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-5 pointer-events-none translate-x-5 -translate-y-5">
//           <img src="https://zorbastays.com/android-chrome-512x512.png" alt="img" 
//                 className="w-full h-full object-contain grayscale"/>
//         </div>

//         <div className="ml-10 mt-6 flex flex-col">
//         <input
//           placeholder="The"
//           value={formData.theTitle}
//           onChange={(e) => handleTyping("theTitle", e.target.value)}
//           maxLength={20}
//           className="text-3xl italic font-serif text-gray-700 bg-transparent outline-none hover:border hover:border-gray-400 w-fit"
//         />
//           {typingField === "theTitle" && (
//             <p className="text-xs text-gray-500">{formData.theTitle.length}/20</p>
//           )}
//         <input
//           placeholder="Living"
//           value={formData.livingTitle}
//           onChange={(e) => handleTyping("livingTitle", e.target.value)}
//           maxLength={25}
//           className="text-5xl PlayfairDisplay tracking-widest text-gray-800 uppercase bg-transparent outline-none hover:border hover:border-gray-400 w-fit"
//         />
//          {typingField === "livingTitle" && (
//             <p className="text-xs text-gray-500">{formData.livingTitle.length}/25</p>
//           )}
//       </div>

//         <div className="montserrat ml-10 mt-6 max-w-[620px] text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">

//         <div>
//           <textarea
//             placeholder="Start Writing..."
//             value={formData.livingDesc1}
//             onChange={(e) => handleTyping("livingDesc1", e.target.value)}
//             maxLength={400}
//             rows={6}
//             className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//           />
//           {typingField === "livingDesc1" && (
//               <p className="text-xs text-gray-500 text-right">{formData.livingDesc1.length}/400</p>
//             )}
//         </div>

//         <div>
//           <textarea
//             placeholder="Start Writing..."
//             value={formData.livingDesc2}
//             onChange={(e) => handleTyping("livingDesc2", e.target.value)}
//             maxLength={400}
//             rows={6}
//             className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//           />
//           {typingField === "livingDesc2" && (
//               <p className="text-xs text-gray-500 text-right">{formData.livingDesc2.length}/400</p>
//             )}
//           </div>

//       </div>


//         <div
//           className="absolute left-12 right-12 bottom-20 h-[460px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//           onClick={() => openFilePicker("page6")}
//         >
//           {images.page6 ? (
//             <img
//               src={images.page6}
//               alt="Uploaded"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500">
//               <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                 <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                 <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                 <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//               </svg>

//               <span className="mt-2">Add Only Webp img</span>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="image/webp"
//             ref={(el) => (fileInputRefs.current["page6"] = el)}
//             onChange={(e) => handleImageUpload(e, "page6")}
//             className="hidden"
//           />
//         </div>
//         <div className="absolute -bottom-16 left-12 flex gap-6">
//            <div className="w-[1px] h-36 bg-gray-400"></div>
//             <div className="w-[1px] h-36 bg-gray-400"></div>
//         </div>

//       </div>

//       {/* PAGE 7 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="absolute top-0 right-12 z-20 flex flex-col items-end">
//             <input
//                 placeholder="Kitchen & Dining"
//                 value={formData.kitchenTitle}
//                 onChange={(e) => handleTyping("kitchenTitle", e.target.value)}
//                 maxLength={25}
//                 className="waterfall italic text-7xl drop-shadow-sm bg-transparent outline-none text-right hover:border hover:border-gray-400"
//               />

//               {typingField === "kitchenTitle" && (
//                 <p className="text-xs text-gray-500">{formData.kitchenTitle.length}/25</p>
//               )}

//           </div>


//           <div className="flex flex-col space-y-6 w-full pt-16">

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page7_img1")}
//             >
//               {images.page7_img1 && (
//                 <img alt="img" src={images.page7_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page7_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page7_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page7_img2")}
//             >
//               {images.page7_img2 && (
//                 <img alt="img" src={images.page7_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page7_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page7_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 8 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col px-12 pt-10 relative">
//           <div className="mb-8 ml-5 flex flex-col">
//             <input
//               type="text"
//               placeholder="The"
//               value={formData.TheBedTitle || ""}
//               onChange={(e) => handleTyping("TheBedTitle", e.target.value)}
//               maxLength={20}
//               className="text-3xl font-serif italic text-gray-800 leading-tight mt-2 bg-transparent outline-none hover:border hover:border-gray-400 w-fit"
//             />

//             {typingField === "TheBedTitle" && (
//               <p className="text-xs text-gray-500">
//                 {(formData.TheBedTitle || "").length}/20
//               </p>
//             )}

//             <input
//               type="text"
//               placeholder="BEDROOMS"
//               value={formData.bedroomTitle || ""}
//               onChange={(e) => handleTyping("bedroomTitle", e.target.value)}
//               maxLength={25}
//               className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2 bg-transparent outline-none hover:border hover:border-gray-400 w-fit"
//             />

//             {typingField === "bedroomTitle" && (
//               <p className="text-xs text-gray-500">
//                 {(formData.bedroomTitle || "").length}/25
//               </p>
//             )}

//           </div>

//           <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
//             <div>
//               <textarea
//                   placeholder="Start Writing..."
//                   value={formData.BedDesc1}
//                   onChange={(e) => handleTyping("BedDesc1", e.target.value)}
//                   maxLength={410}
//                   rows={6}
//                   className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//                 />

//                 {typingField === "BedDesc1" && (
//                   <p className="text-xs text-gray-500 text-right">{formData.BedDesc1.length}/410</p>
//                 )}

//             </div>

//             <div>
//               <textarea
//                   placeholder="Start Writing..."
//                   value={formData.BedDesc2}
//                   onChange={(e) => handleTyping("BedDesc2", e.target.value)}
//                   maxLength={350}
//                   rows={5}
//                   className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//                 />

//                 {typingField === "BedDesc2" && (
//                   <p className="text-xs text-gray-500 text-right">{formData.BedDesc2.length}/350</p>
//                 )}
//               </div>

//           </div>

//           <div
//             className="montserrat flex flex-col space-y-4 text-gray-800 tracking-widest text-[14.5px] text-justify leading-relaxed"
//             style={{ wordSpacing: "1px" }}
//           >
//           </div>
          

//           <div className="mt-5 w-full overflow-hidden border-2 border-gray-300 h-[450px] cursor-pointer"
//            onClick={() => openFilePicker("page8")}
//           >
//           {images.page8 ? (
//             <img
//               src={images.page8}
//               alt="Uploaded"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="flex flex-col items-center justify-center h-full text-gray-500">
//               <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                 <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                 <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                 <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                 <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//               </svg>

//               <span className="mt-2">Add Only Webp img</span>
//             </div>
//           )}

//           <input
//             type="file"
//             accept="image/webp"
//             ref={(el) => (fileInputRefs.current["page8"] = el)}
//             onChange={(e) => handleImageUpload(e, "page8")}
//             className="hidden"
//           />

//           </div>

//           <div className="absolute -bottom-20 left-0 w-full flex justify-center items-center space-x-4">

//             <div className="w-12 h-[1px] bg-gray-400"></div>

//             <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
//               <img
//                 src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
//                 alt="Logo"
//                 className="w-7 h-5 brightness-0 opacity-70"
//               />
//             </div>

//             <div className="w-12 h-[1px] bg-gray-400"></div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 9 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page9_img1")}
//             >
//               {images.page9_img1 && (
//                 <img alt="img" src={images.page9_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page9_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page9_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page9_img2")}
//             >
//               {images.page9_img2 && (
//                   <img alt="img" src={images.page9_img2} className="w-full h-full object-cover" />
//                 )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page9_img2"] = el)}
//                  onChange={(e) => handleImageUpload(e, "page9_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 10 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page10_img1")}
//             >
//               {images.page10_img1 && (
//                 <img alt="img" src={images.page10_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page10_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page10_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page10_img2")}
//             >
//               {images.page10_img2 && (
//                 <img alt="img" src={images.page10_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page10_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page10_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 11 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page11_img1")}
//             >
//               {images.page11_img1 ? (
//                 <img
//                   src={images.page11_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page11_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page11_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full h-[450px]">

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page11_img2")}
//               >
//                 {images.page11_img2 ? (
//                   <img
//                     src={images.page11_img2}
//                     alt="Bedroom Seating"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page11_img2"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page11_img2")}
//                   className="hidden"
//                 />
//               </div>

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page11_img3")}
//               >
//                 {images.page11_img3 ? (
//                   <img
//                     src={images.page11_img3}
//                     alt="Bedroom Detail"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page11_img3"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page11_img3")}
//                   className="hidden"
//                 />
//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 12 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page12_img1")}
//             >
//               {images.page12_img1 ? (
//                 <img
//                   src={images.page12_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page12_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page12_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full items-start">

//             <div
//               className="flex-1 h-[300px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page12_img2")}
//             >
//               {images.page12_img2 ? (
//                 <img
//                   src={images.page12_img2}
//                   alt="Bedroom Seating"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page12_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page12_img2")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="flex-1 h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page12_img3")}
//             >
//               {images.page12_img3 ? (
//                 <img
//                   src={images.page12_img3}
//                   alt="Bedroom Detail"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page12_img3"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page12_img3")}
//                 className="hidden"
//               />
//             </div>

//           </div>


//           </div>

//         </div>

//       </div>

//       {/* PAGE 13 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page13_img1")}
//             >
//               {images.page13_img1 ? (
//                 <img
//                   src={images.page13_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page13_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page13_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full h-[450px]">

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page13_img2")}
//               >
//                 {images.page13_img2 ? (
//                   <img
//                     src={images.page13_img2}
//                     alt="Bedroom Seating"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page13_img2"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page13_img2")}
//                   className="hidden"
//                 />
//               </div>

//               <div
//                 className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//                 onClick={() => openFilePicker("page13_img3")}
//               >
//                 {images.page13_img3 ? (
//                   <img
//                     src={images.page13_img3}
//                     alt="Bedroom Detail"
//                     className="w-full h-full object-cover"
//                   />
//                 ) : (
//                   <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                     <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                       <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                       <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                       <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                       <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                     </svg>

//                     <span className="mt-2">Add Only Webp img</span>

//                   </div>
//                 )}

//                 <input
//                   type="file"
//                   accept="image/webp"
//                   ref={(el) => (fileInputRefs.current["page13_img3"] = el)}
//                   onChange={(e) => handleImageUpload(e, "page13_img3")}
//                   className="hidden"
//                 />
//               </div>

//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 14 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page14_img1")}
//             >
//               {images.page14_img1 && (
//                 <img alt="img" src={images.page14_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page14_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page14_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page14_img2")}
//             >
//               {images.page14_img2 && (
//                 <img alt="img" src={images.page14_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page14_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page14_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 15 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           {/* <div className="absolute top-0 left-6 z-20 flex items-center w-full">
  
//             <input
//               type="text"
//               placeholder="Common Areas"
//               value={formData.CommonAreas || ""}
//               onChange={(e) => handleTyping("CommonAreas", e.target.value)}
//               maxLength={20}
//               className="text-7xl waterfall italic text-gray-800 pr-6 bg-transparent outline-none 
//               w-full max-w-[350px] hover:border hover:border-gray-400"
//             />

//             {typingField === "CommonAreas" && (
//               <p className="text-xs text-gray-500 ml-2">
//                 {(formData.CommonAreas || "").length}/20
//               </p>
//             )}

//             <div className="flex-1 h-[1px] bg-gray-400 -mr-6"></div>
//           </div> */}
//           <div className="absolute top-0 left-6 z-20 flex items-center w-full">
  
//           <input
//             type="text"
//             placeholder="Common Areas"
//             value={formData.CommonAreas || ""}
//             onChange={(e) => handleTyping("CommonAreas", e.target.value)}
//             maxLength={20}
//             className="text-7xl waterfall italic text-gray-800 pr-6 bg-transparent outline-none 
//             w-auto min-w-[330px] max-w-[800px] hover:border hover:border-gray-400"
//             style={{
//               width: `${Math.max(200, (formData.CommonAreas?.length || 15) * 22)}px`
//             }}
//           />

//           {typingField === "CommonAreas" && (
//             <p className="text-xs text-gray-500 whitespace-nowrap">
//               {(formData.CommonAreas || "").length}/20
//             </p>
//           )}
//           <div className="flex-1 h-[1px] bg-gray-400"></div>

//         </div>

//           <div className="absolute top-24 left-10 w-[1px] h-[970px] bg-gray-400"></div>

//           <div className="flex flex-col space-y-4 w-full h-[950px] pt-28 pl-16">

//             <div
//               className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page15_img1")}
//             >
//               {images.page15_img1 ? (
//                 <img
//                   src={images.page15_img1}
//                   alt="Common Area"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page15_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page15_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="flex-1 border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page15_img2")}
//             >
//               {images.page15_img2 ? (
//                 <img
//                   src={images.page15_img2}
//                   alt="Lounge Area"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page15_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page15_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>
//       </div>

//       {/* PAGE 16 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page16_img1")}
//             >
//               {images.page16_img1 && (
//                 <img alt="img" src={images.page16_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page16_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page16_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page16_img2")}
//             >
//               {images.page16_img2 && (
//                 <img alt="img" src={images.page16_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page16_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page16_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 17 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page17_img1")}
//             >
//               {images.page17_img1 && (
//                 <img alt="img" src={images.page17_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page17_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page17_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page17_img2")}
//             >
//               {images.page17_img2 && (
//                 <img alt="img" src={images.page17_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page17_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page17_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 18 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="flex flex-col space-y-4 w-full h-full pb-16">

//             <div
//               className="w-full h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page18_img1")}
//             >
//               {images.page18_img1 ? (
//                 <img
//                   src={images.page18_img1}
//                   alt="Master Bedroom"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>

//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page18_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page18_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div className="flex space-x-4 w-full items-start">

//             <div
//               className="flex-1 h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page18_img2")}
//             >
//               {images.page18_img2 ? (
//                 <img
//                   src={images.page18_img2}
//                   alt="Bedroom Seating"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page18_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page18_img2")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="flex-1 h-[300px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page18_img3")}
//             >
//               {images.page18_img3 ? (
//                 <img
//                   src={images.page18_img3}
//                   alt="Bedroom Detail"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">
//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>
//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               )}

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page18_img3"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page18_img3")}
//                 className="hidden"
//               />
//             </div>

//           </div>


//           </div>

//         </div>

//       </div>

//       {/* PAGE 19 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page19_img1")}
//             >
//               {images.page19_img1 && (
//                 <img alt="img" src={images.page19_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page19_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page19_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page19_img2")}
//             >
//               {images.page19_img2 && (
//                 <img alt="img" src={images.page19_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page19_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page19_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 20 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-16 px-8">

//           <div className="flex flex-col space-y-6 w-full">

//             <div
//               className="h-[450px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page20_img1")}
//             >
//               {images.page20_img1 && (
//                 <img alt="img" src={images.page20_img1} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>

//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page20_img1"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page20_img1")}
//                 className="hidden"
//               />
//             </div>

//             <div
//               className="h-[420px] border-2 border-gray-300 cursor-pointer overflow-hidden"
//               onClick={() => openFilePicker("page20_img2")}
//             >
//               {images.page20_img2 && (
//                 <img alt="img" src={images.page20_img2} className="w-full h-full object-cover" />
//               )}
//                 <div className="flex flex-col items-center justify-center h-full text-gray-500">

//                   <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
//                     <rect x="2" y="4" width="16" height="13" rx="2" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="6.5" cy="8.5" r="1.5" fill="black"/>
//                     <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5"/>
//                     <circle cx="17" cy="17" r="6" fill="white" stroke="black" strokeWidth="1.5"/>
//                     <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5"/>
//                   </svg>

//                   <span className="mt-2">Add Only Webp img</span>
//                 </div>
//               <input
//                 type="file"
//                 accept="image/webp"
//                 ref={(el) => (fileInputRefs.current["page20_img2"] = el)}
//                 onChange={(e) => handleImageUpload(e, "page20_img2")}
//                 className="hidden"
//               />
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 21 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col px-12 pt-16 relative">

//           {/* Section 1 */}
//           <div className="mb-12">
//             <input
//               placeholder="Feel Every Destination"
//               value={formData.Destination}
//               onChange={(e) => handleTyping("Destination", e.target.value)}
//               maxLength={30}
//               className="text-4xl PlayfairDisplay text-gray-800 mb-5 bg-transparent outline-none hover:border hover:border-gray-400"
//             />
//               {typingField === "Destination" && (
//                   <p className="text-xs text-gray-500">{formData.Destination.length}/30</p>
//               )}
                
//             <textarea
//               placeholder="Start Writing..."
//               value={formData.DestinationDesc}
//               onChange={(e) => handleTyping("DestinationDesc", e.target.value)}
//               maxLength={500}
//               rows={7}
//               className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//             />
//               {typingField === "DestinationDesc" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.DestinationDesc.length}/500</p>
//               )}

//             <div
//               className="relative w-full h-40 mt-5 overflow-hidden rounded-sm bg-cover bg-center flex flex-col items-center justify-center gap-3"
//               style={{ backgroundImage: "url('../assets/03.jpg')" }}
//             >
//               <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>

//               <div className="relative z-10 w-[80%] text-center">
//                 <input
//                   type="text"
//                   placeholder="Check Travel Guide for Your Stay"
//                   value={formData.travelTitle || ""}
//                   onChange={(e) => handleTyping("travelTitle", e.target.value)}
//                   maxLength={50}
//                   className="text-2xl font-bold text-gray-800 bg-transparent outline-none text-center w-full"
//                 />

//                 {typingField === "travelTitle" && (
//                   <p className="text-xs text-gray-500 mt-1">
//                     {(formData.travelTitle || "").length}/50
//                   </p>
//                 )}
//               </div>

//               <div className="relative z-10 w-auto text-center">
//                 <input
//                   type="text"
//                   placeholder="Add link"
//                   value={formData.travelLink || ""}
//                   onChange={(e) => handleTyping("travelLink", e.target.value)}
//                   className="text-sm px-3 py-1 bg-black text-white text-center print:hidden"
//                 />

//                 <p className="hidden print:block text-sm px-3 py-1 bg-black text-white text-center">
//                   {formData.travelLink || "Add Link"}
//                 </p>

//               </div>

//             </div>

//           </div>

//           {/* Section 2 */}
//           <div>
//             <input
//               placeholder="Concierge at Your Service"
//               value={formData.Service}
//               onChange={(e) => handleTyping("Service", e.target.value)}
//               maxLength={30}
//               className="text-4xl PlayfairDisplay text-gray-800 mb-5 bg-transparent outline-none hover:border hover:border-gray-400 w-full"
//             />
//               {typingField === "Service" && (
//                   <p className="text-xs text-gray-500">{formData.Service.length}/30</p>
//                 )}
                
//             <textarea
//               placeholder="Start Writing..."
//               value={formData.ServiceDesc}
//               onChange={(e) => handleTyping("ServiceDesc", e.target.value)}
//               maxLength={500}
//               rows={7}
//               className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//             />
//               {typingField === "ServiceDesc" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.ServiceDesc.length}/500</p>
//               )}

//             <div
//               className="relative w-full h-40 mt-5 overflow-hidden rounded-sm bg-cover bg-top flex flex-col items-center justify-center gap-3"
//               style={{ backgroundImage: "url('../assets/03.jpg')" }}
//             >
//               <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>

//               <div className="relative z-10 w-[80%] text-center">
//                 <input
//                   type="text"
//                   placeholder="Explore Concierge Services"
//                   value={formData.conciergeTitle || ""}
//                   onChange={(e) => handleTyping("conciergeTitle", e.target.value)}
//                   maxLength={50}
//                   className="text-2xl font-bold text-gray-800 bg-transparent outline-none text-center w-full"
//                 />

//                 {typingField === "conciergeTitle" && (
//                   <p className="text-xs text-gray-500 mt-1">
//                     {(formData.conciergeTitle || "").length}/50
//                   </p>
//                 )}
//               </div>

//               <div className="relative z-10 w-auto text-center">
//                 <input
//                   type="text"
//                   placeholder="Add link"
//                   value={formData.conciergeLink || ""}
//                   onChange={(e) => handleTyping("conciergeLink", e.target.value)}
//                   className="text-sm px-3 py-1 bg-black text-white text-center print:hidden"
//                 />

//                 <p className="hidden print:block text-sm px-3 py-1 bg-black text-white text-center">
//                   {formData.conciergeLink || "Add Link"}
//                 </p>
//               </div>

//             </div>


//           </div>

//         </div>

//       </div>

//       {/* PAGE 22 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col relative pt-10 px-8">

//           <div className="absolute top-10 right-12 z-20 flex items-center justify-end w-full">
//             <div className="flex-1 h-[1px] bg-gray-400"></div>
//             <span className="waterfall italic text-7xl text-gray-800 pl-6">
//               About Zorba
//             </span>
//           </div>

//           <div className="absolute top-32 -bottom-12 right-12 w-[1.5px] bg-gray-400"></div>

//           <div className="flex flex-col justify-center h-full max-w-[95%] pr-16 pl-8 pt-80">

//             <input
//               placeholder="Find your self in nature."
//               value={formData.nature}
//               onChange={(e) => handleTyping("nature", e.target.value)}
//               maxLength={30}
//               className="text-4xl PlayfairDisplay text-gray-800 mb-8 bg-transparent outline-none hover:border hover:border-gray-400"
//             />
//             {typingField === "nature" && (
//                 <p className="text-xs text-gray-500">{formData.nature.length}/30</p>
//             )}

//             <div
//               className="montserrat flex flex-col space-y-8 text-gray-800 text-[15px] tracking-widest text-justify"
//               style={{ wordSpacing: "1px" }}
//             >
//               <textarea
//                   placeholder="Start Writing..."
//                   value={formData.natureDesc1}
//                   onChange={(e) => handleTyping("natureDesc1", e.target.value)}
//                   maxLength={400}
//                   rows={8}
//                   className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//                 />
//               {typingField === "natureDesc1" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.natureDesc1.length}/400</p>
//               )}

//               <textarea
//                   placeholder="Start Writing..."
//                   value={formData.natureDesc2}
//                   onChange={(e) => handleTyping("natureDesc2", e.target.value)}
//                   maxLength={400}
//                   rows={6}
//                   className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//                 />
//               {typingField === "natureDesc2" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.natureDesc2.length}/400</p>
//               )}

//               <textarea
//                   placeholder="Start Writing..."
//                   value={formData.natureDesc3}
//                   onChange={(e) => handleTyping("natureDesc3", e.target.value)}
//                   maxLength={300}
//                   rows={7}
//                   className="w-full bg-transparent outline-none resize-none hover:border hover:border-gray-400 p-2"
//                 />
//               {typingField === "natureDesc3" && (
//                 <p className="text-xs text-gray-500 text-right">{formData.natureDesc3.length}/300</p>
//               )}
//             </div>

//           </div>

//         </div>

//       </div>

//       {/* PAGE 23 */}
//       <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">

//         <div className="w-full h-full flex flex-col justify-between items-center py-24 px-12">

//           <div className="flex flex-col items-center mt-60">
//             <img
//               src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public"
//               alt="Zorba Stays"
//               className="h-44 w-auto object-contain brightness-0"
//             />
//           </div>

//           <div className="absolute bottom-3 items-center space-y-32">

//             <div className="text-center">
//               <span className="waterfall text-7xl block">
//                 Indulge in the extraordinary;
//               </span>
//               <span className="waterfall text-6xl block">
//                 life's too short for ordinary
//               </span>
//             </div>

//             <div className="flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">

//               <a href="https://zorbastays.com/" target="_blank" rel="noopener noreferrer">
//                 <span>www.zorbastays.com</span>
//               </a>

//               <span className="h-3 w-[1px] bg-gray-400"></span>

//               <a href="mailto:info@zorbastays.com">
//                 <span>info@zorbastays.com</span>
//               </a>

//               <span className="h-3 w-[1px] bg-gray-400"></span>

//               <span>63552-31066, 98750-28066</span>

//             </div>

//           </div>

//         </div>

//       </div>

//     </div>
//   );
// };

// export default BrochureElementor;

