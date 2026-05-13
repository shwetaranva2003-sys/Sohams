import React, { useState, useEffect, useRef } from "react";
// import Menubar from "../Menubar/Menubar";
import { Outlet } from "react-router-dom";
import { GrFormCheckmark } from "react-icons/gr";
import { IoMdClose } from "react-icons/io";

// ── Defined OUTSIDE component so ref is never lost on re-render ───────────────
const ImgPlaceholder = ({ size = 60 }) => (
  <div className="flex flex-col items-center justify-center h-full text-gray-500">
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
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
      <path d="M2 13L6 9L11 14L14 11L18 15" stroke="black" strokeWidth="1.5" />
      <circle
        cx="17"
        cy="17"
        r="6"
        fill="white"
        stroke="black"
        strokeWidth="1.5"
      />
      <path d="M17 14V20M14 17H20" stroke="black" strokeWidth="1.5" />
    </svg>
    <span className="mt-2">Add Only Webp img</span>
  </div>
);

const ImageBox = ({
  imgSrc,
  className = "",
  style = {},
}) => (
  <div
    className={`border-2 border-gray-300 overflow-hidden relative ${className}`}
    style={style}
  >
    {imgSrc ? (
      <img src={imgSrc} alt="Uploaded" className="w-full h-full object-cover" />
    ) : (
      <ImgPlaceholder />
    )}
  </div>
);

const DisplayText = ({ value, placeholder = "", className = "", style = {} }) => (
  <p className={`${className} whitespace-pre-line break-words`} style={style}>
    {value || placeholder}
  </p>
);

const BrochurePDF = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  // const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    const savedState = localStorage.getItem("menubarOpen");

    if (savedState !== null) {
      return JSON.parse(savedState);
    }

    return window.innerWidth >= 1024;
  });
  const [formData, setFormData] = useState({
    villaName: "",
    topText: "",
    location: "",
    villaDesc1: "",
    villaDesc2: "",
    curateTitle1: "",
    curateDesc1: "",
    curateTitle2: "",
    curateDesc2: "",
    curateTitle3: "",
    curateDesc3: "",
    curateTitle4: "",
    curateDesc4: "",
    curateTitle5: "",
    curateDesc5: "",
    theTitle: "",
    livingTitle: "",
    livingDesc1: "",
    livingDesc2: "",
    kitchenTitle: "",
    poolTitle: "",
    TheBedTitle: "",
    bedroomTitle: "",
    BedDesc1: "",
    BedDesc2: "",
    CommonAreas: "",
    Destination: "",
    DestinationDesc: "",
    travelTitle: "",
    travelLink: "",
    Service: "",
    ServiceDesc: "",
    conciergeTitle: "",
    conciergeLink: "",
    nature: "",
    natureDesc1: "",
    natureDesc2: "",
    natureDesc3: "",
  });

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [images, setImages] = useState({});
  const fileInputRefs = useRef({});

  const handleImageUpload = (e, key) => {
    const file = e.target.files[0];
    if (file && file.type === "image/webp") {
      setImages((prev) => ({ ...prev, [key]: URL.createObjectURL(file) }));
    } else {
      alert("Only .webp images are allowed");
    }
  };

  const openFilePicker = (key) => {
    if (fileInputRefs.current[key]) fileInputRefs.current[key].click();
  };

  const [activeField, setActiveField] = useState(null);

  // Amenities
  const [showPopup, setShowPopup] = useState(false);
  const [, setSearchActive] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [tempSelected, setTempSelected] = useState([]);
  const [error, setError] = useState("");
  const [amenitiesList, setAmenitiesList] = useState([]);

  useEffect(() => {
    fetch("https://dash.zorbastays.com/web-backend/getAmenities")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const formatted = data.data.map((item) => ({
            id: item.id,
            name: item.name,
            imgSrc: item.url,
          }));
          setAmenitiesList(formatted);
        }
      })
      .catch((err) => console.error("Failed to load amenities", err));
  }, []);

  const filteredAmenities = amenitiesList.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  const handleSelect = (item) => {
    const exists = tempSelected.find((a) => a.id === item.id);
    if (exists) {
      setTempSelected(tempSelected.filter((a) => a.name !== item.name));
    } else {
      if (tempSelected.length < 20) setTempSelected([...tempSelected, item]);
    }
  };

  const handleOk = () => {
    if (tempSelected.length === 0) {
      setError("You have to select at least 1 amenity");
      return;
    }
    setSelectedAmenities(tempSelected);
    setShowPopup(false);
    setSearchActive(false);
    setError("");
  };

  const chunkAmenities = (arr, size) => {
    const result = [];
    for (let i = 0; i < arr.length; i += size)
      result.push(arr.slice(i, i + size));
    return result;
  };

  const pages = chunkAmenities(selectedAmenities, 10);

  const page2Ref = useRef(null);

  useEffect(() => {
    const currentRef = page2Ref.current;
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setTimeout(() => setShowPopup(true), 1000);
          observerInstance.unobserve(entry.target);
        }
      },
      { threshold: 0.6 },
    );
    if (currentRef) observer.observe(currentRef);
    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  const handleCancel = () => {
    setTempSelected(selectedAmenities);
    setShowPopup(false);
    setError("");
  };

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

  // ── IMAGE KEYS (matching DB columns without img_ prefix) ─────────────────
  const IMAGE_KEYS = [
    "page1",
    "page3",
    "page5_1",
    "page5_2",
    "page5_3",
    "page6",
    "page7_1",
    "page7_2",
    "page8",
    "page9_1",
    "page9_2",
    "page10_1",
    "page10_2",
    "page11_1",
    "page11_2",
    "page11_3",
    "page12_1",
    "page12_2",
    "page12_3",
    "page13_1",
    "page13_2",
    "page13_3",
    "page14_1",
    "page14_2",
    "page15_1",
    "page15_2",
    "page16_1",
    "page16_2",
    "page17_1",
    "page17_2",
    "page18_1",
    "page18_2",
    "page18_3",
    "page19_1",
    "page19_2",
    "page20_1",
    "page20_2",
  ];

  const handleSave = async () => {
    const emptyFields = Object.entries(formData)
      .filter(([, val]) => !val || val.trim() === "")
      .map(([key]) => key);
    if (emptyFields.length > 0) {
      alert(
        `Please fill in all fields before saving.\n\nEmpty: ${emptyFields.join(", ")}`,
      );
      return;
    }

    const missingImgs = IMAGE_KEYS.filter(
      (key) => !fileInputRefs.current[key]?.files?.[0],
    );
    if (missingImgs.length > 0) {
      alert(
        `Please upload all images before saving.\n\nMissing: ${missingImgs.join(", ")}`,
      );
      return;
    }

    if (selectedAmenities.length === 0) {
      alert("Please select at least 1 amenity.");
      return;
    }

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, val]) =>
      formDataToSend.append(key, val || ""),
    );
    const amenityIds = selectedAmenities.map((a) => a.id);
    formDataToSend.append("amenity_ids", JSON.stringify(amenityIds));
    IMAGE_KEYS.forEach((key) => {
      const fileInput = fileInputRefs.current[key];
      if (fileInput?.files?.[0]) formDataToSend.append(key, fileInput.files[0]);
    });

    try {
      const res = await fetch(
        "https://dash.zorbastays.com/web-backend/createBrochure",
        {
          method: "POST",
          body: formDataToSend,
        },
      );
      const data = await res.json();
      if (data.success) {
        alert("Brochure saved! ID: " + data.data.id);
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("Failed to save brochure. Please try again.");
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // layout page
  const [showLayoutPopup, setShowLayoutPopup] = useState(false);
  const [activeInsertSection, setActiveInsertSection] = useState(null);

  const [dynamicPages1, setDynamicPages1] = useState([]);
  const [dynamicPages2, setDynamicPages2] = useState([]);

  const openPopup = (section) => {
    setActiveInsertSection(section);
    setShowLayoutPopup(true);
  };

  const addLayoutPage = (layoutType) => {
    const newId = Date.now();
    if (activeInsertSection === "afterPage9") {
      setDynamicPages1([...dynamicPages1, { id: newId, type: layoutType }]);
    } else {
      setDynamicPages2([...dynamicPages2, { id: newId, type: layoutType }]);
    }
    setShowLayoutPopup(false);
  };

  const [editingPageId, setEditingPageId] = useState(null);

  const renderDynamicLayout = (page) => (
    <div key={page.id} className="mt-5">
      {page.type === "layout1" && (
        <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
          <div className="w-full h-full flex flex-col relative pt-16 px-1">
            <div className="flex flex-col space-y-6 w-full">
              <ImageBox
                imgKey={`dyn_${page.id}_1`}
                imgSrc={images[`dyn_${page.id}_1`]}
                onOpen={openFilePicker}
                onUpload={handleImageUpload}
                inputRef={(el) =>
                  (fileInputRefs.current[`dyn_${page.id}_1`] = el)
                }
                className="h-[450px]"
              />
              <ImageBox
                imgKey={`dyn_${page.id}_2`}
                imgSrc={images[`dyn_${page.id}_2`]}
                onOpen={openFilePicker}
                onUpload={handleImageUpload}
                inputRef={(el) =>
                  (fileInputRefs.current[`dyn_${page.id}_2`] = el)
                }
                className="h-[420px]"
              />
            </div>
          </div>
        </div>
      )}

      {page.type === "layout2" && (
        <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
          <div className="w-full h-full flex flex-col relative pt-10 px-1">
            <div className="flex flex-col space-y-4 w-full h-full pb-16">
              <ImageBox
                imgKey={`dyn_${page.id}_1`}
                imgSrc={images[`dyn_${page.id}_1`]}
                onOpen={openFilePicker}
                onUpload={handleImageUpload}
                inputRef={(el) =>
                  (fileInputRefs.current[`dyn_${page.id}_1`] = el)
                }
                className="w-full h-[450px]"
              />
              <div className="flex space-x-4 w-full h-[450px]">
                <ImageBox
                  imgKey={`dyn_${page.id}_2`}
                  imgSrc={images[`dyn_${page.id}_2`]}
                  onOpen={openFilePicker}
                  onUpload={handleImageUpload}
                  inputRef={(el) =>
                    (fileInputRefs.current[`dyn_${page.id}_2`] = el)
                  }
                  className="flex-1"
                />
                <ImageBox
                  imgKey={`dyn_${page.id}_3`}
                  imgSrc={images[`dyn_${page.id}_3`]}
                  onOpen={openFilePicker}
                  onUpload={handleImageUpload}
                  inputRef={(el) =>
                    (fileInputRefs.current[`dyn_${page.id}_3`] = el)
                  }
                  className="flex-1"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {page.type === "layout3" && (
        <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
          <div className="w-full h-full flex flex-col relative pt-10 px-1">
            <div className="flex flex-col space-y-4 w-full h-full pb-16">
              <ImageBox
                imgKey={`dyn_${page.id}_1`}
                imgSrc={images[`dyn_${page.id}_1`]}
                onOpen={openFilePicker}
                onUpload={handleImageUpload}
                inputRef={(el) =>
                  (fileInputRefs.current[`dyn_${page.id}_1`] = el)
                }
                className="w-full h-[450px]"
              />
              <div className="flex space-x-4 w-full items-start">
                <ImageBox
                  imgKey={`dyn_${page.id}_2`}
                  imgSrc={images[`dyn_${page.id}_2`]}
                  onOpen={openFilePicker}
                  onUpload={handleImageUpload}
                  inputRef={(el) =>
                    (fileInputRefs.current[`dyn_${page.id}_2`] = el)
                  }
                  className="flex-1 h-[300px]"
                />
                <ImageBox
                  imgKey={`dyn_${page.id}_3`}
                  imgSrc={images[`dyn_${page.id}_3`]}
                  onOpen={openFilePicker}
                  onUpload={handleImageUpload}
                  inputRef={(el) =>
                    (fileInputRefs.current[`dyn_${page.id}_3`] = el)
                  }
                  className="flex-1 h-[450px]"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const handleLayoutChangeFromPopup = (layoutType) => {
    setDynamicPages1((prev) =>
      prev.map((p) =>
        p.id === editingPageId ? { ...p, type: layoutType } : p,
      ),
    );

    setDynamicPages2((prev) =>
      prev.map((p) =>
        p.id === editingPageId ? { ...p, type: layoutType } : p,
      ),
    );

    setShowLayoutPopup(false);
    setEditingPageId(null);
  };

  return (
    <div className="flex bg-[#F8F9FA]">
      {/* <Menubar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        isMobile={isMobile}
      /> */}

      <main
        className={`p-5 lg:p-6 transition-all duration-500 w-full ${
          isMobile ? "ml-0" : isSidebarOpen ? "ml-64" : "ml-16"
        }`}
      >
        <Outlet />

        {/* Header */}
        <div className="flex justify-between gap-5 items-start lg:items-center">
          <div className="flex flex-col lg:flex-row gap-5 items-center">
            <p className="font-semibold text-xl text-gray-700 ml-10 lg:ml-0">
              Brochure Elementor
            </p>
          </div>
          <div className="flex gap-2 items-center"></div>
        </div>

        <div className="my-5">
          <div className="min-h-screen flex flex-col items-center gap-5 py-10 print:gap-0 print:py-0 print:bg-[#f8f7f6]">
            <style
              dangerouslySetInnerHTML={{
                __html: `
              @page { size: A4 portrait; margin: 0; }
              @media print {
                html, body { width: 210mm; margin: 0; padding: 0; height: auto !important;
                  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                body { zoom: 100%; }
                .print-page { width: 210mm !important; min-height: 297mm !important;
                  page-break-after: always; break-after: page;
                  page-break-inside: avoid; break-inside: avoid; margin: 0 !important; }
                .print-page:last-of-type { page-break-after: auto !important; break-after: auto !important; }
                .shadow-md { box-shadow: none !important; }
              }
            `,
              }}
            />

            {/* ═══ PAGE 1 ═══ */}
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

              {/* Villa Name Display */}
              <div className="mt-20 text-center">
                <h1 className="text-4xl PlayfairDisplay text-gray-800 tracking-wide text-center break-words">
                  {formData.villaName || "The Villa Name"}
                </h1>
              </div>

              <div className="mt-20 w-full relative group px-4">
                
                {/* Top Text Display */}
                <div className="relative">
                  <p className="montserrat w-full py-2 pl-2 pr-4 text-xs tracking-widest uppercase text-right text-gray-800 break-words">
                    {formData.topText || "ENTER TEXT..."}
                  </p>
                </div>

                {/* Image Upload */}
                  <div className="w-full aspect-[4/3] bg-transparent overflow-hidden border-2 border-gray-300">
                    {images.page1 ? (
                      <img
                        src={images.page1}
                        alt="Uploaded"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImgPlaceholder size={60} />
                    )}
                  </div>

                {/* Location Display */}
                <div className="absolute -mt-3 right-0 transform z-10 w-full">
                  <h2 className="windsong w-full mx-auto text-7xl text-gray-900 text-right break-words">
                    {formData.location || "Add Location..."}
                  </h2>
                </div>
              </div>

              {/* Footer */}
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

            {/* ═══ PAGE 2 — AMENITIES ═══ */}
            <>
              {pages.length === 0 ? (
                <div
                  ref={page2Ref}
                  className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12"
                >
                  <div>
                    <p className="EBGaramond text-3xl text-gray-800 leading-tight">
                      The
                    </p>
                    <h2 className="PlayfairDisplay text-4xl text-gray-800 uppercase mt-2">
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
                        <p className="EBGaramond text-3xl text-gray-800 leading-tight">
                          The
                        </p>
                        <h2 className="PlayfairDisplay text-4xl text-gray-800 uppercase mt-2">
                          AMENITIES
                        </h2>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-y-12 mt-20">
                      {page.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-4"
                        >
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
                        <IoMdClose size={20} />
                      </button>
                    )}
                    <h2 className="text-2xl text-center font-semibold">
                      Amenities
                    </h2>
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
                      <p className="text-red-500 text-sm text-center mb-3">
                        {error}
                      </p>
                    )}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-h-[350px] overflow-y-auto overflow-hidden">
                      {filteredAmenities.map((item, index) => {
                        const isSelected = tempSelected.find(
                          (a) => a.name === item.name,
                        );
                        return (
                          <div
                            key={index}
                            onClick={() => handleSelect(item)}
                            className={`relative p-2 border rounded-lg cursor-pointer flex flex-col items-center w-40 h-40 ${isSelected ? "border-black bg-gray-100" : "border-gray-200"}`}
                          >
                            <div className="absolute top-2 right-2">
                              <div
                                className={`w-4 h-4 rounded-full flex items-center justify-center border ${isSelected ? "bg-black border-black" : "border-gray-400 bg-white"}`}
                              >
                                {isSelected && (
                                  <GrFormCheckmark className="text-white" />
                                )}
                              </div>
                            </div>
                            <div className="w-24 h-24 flex items-center justify-center">
                              <img
                                src={item.imgSrc}
                                alt={item.name}
                                className="max-w-full max-h-full object-contain"
                              />
                            </div>
                            <p className="text-xs mt-3 text-center tracking-wide">
                              {item.name}
                            </p>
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

            {/* ═══ PAGE 3 ═══ */}
            <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
              <div className="mb-8 ml-1">
                <h1 className="EBGaramond text-3xl text-gray-800 leading-tight">
                  The
                </h1>
                <h2 className="PlayfairDisplay text-4xl text-gray-800 uppercase mt-2">
                  Villa
                </h2>
              </div>
              <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
                <div>
                  <DisplayText
                    value={formData.villaDesc1}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                </div>
                <div>
                  <DisplayText
                    value={formData.villaDesc2}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                </div>
              </div>

              <div
                className="absolute left-12 right-12 h-[430px] z-20 bottom-[110px] border-2 border-gray-300 overflow-hidden"
              >
                {images.page3 ? (
                  <img
                    src={images.page3}
                    alt="Uploaded"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImgPlaceholder />
                )}
              </div>
              <div className="absolute left-8 w-28 h-28 opacity-20 grayscale z-10 bottom-[19px]">
                <img
                  src="https://zorbastays.com/android-chrome-512x512.png"
                  alt="Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* ═══ PAGE 4 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative">
              <div className="w-full h-full flex flex-col pt-10 px-16 relative">
                <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-20 -ml-5">
                  The way we curate.
                </h2>
                <div className="relative w-full flex-1">
                  <div className="absolute -top-16 mt-4 -right-5 inset-0 flex justify-center pointer-events-none">
                    <img
                      src="https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/3ea0d39f-9e34-4305-7ea0-07304c880a00/public" 
                      alt="timeline"
                      className="opacity-60 w-auto h-[750px] object-contain"
                    />
                  </div>
                  <div className="relative z-10 flex flex-col space-y-3">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div
                        key={n}
                        className={`max-w-[285px] 
                        ${n === 2
                          ? "w-full self-end mr-20 relative -top-16"
                          : n === 3
                            ? "w-full self-end mr-12"
                            : n === 5
                              ? "w-full self-end relative -top-10"
                              : "self-start"
                        }`}
                      >
                        <DisplayText
                          value={formData[`curateTitle${n}`]}
                          placeholder="Title..."
                          className="PlayfairDisplay text-xl text-gray-800 w-full leading-tight overflow-hidden"
                        />
                        <DisplayText
                          value={formData[`curateDesc${n}`]}
                          placeholder="Start Writing..."
                          className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide w-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute -bottom-10 left-0 w-full text-center">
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

            {/* ═══ PAGE 5 ═══ */} 
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative">
                <div className="absolute -top-12 left-6 w-[1px] h-[220px] bg-gray-400"></div>
                <div className="flex flex-col items-end z-10 mt-24">
                  <DisplayText
                    value={formData.poolTitle}
                    placeholder="A private pool..."
                    className="waterfall text-7xl text-gray-900 text-right max-w-[90%]"
                  />
                </div>
                <div className="w-full flex flex-row space-x-4">
                  <div className="flex flex-col space-y-4 w-[65%]">
                    <ImageBox
                      imgKey="page5_1"
                      imgSrc={images["page5_1"]}
                      onOpen={openFilePicker}
                      onUpload={handleImageUpload}
                      inputRef={(el) => (fileInputRefs.current["page5_1"] = el)}
                      className="aspect-[16/12]"
                    />
                    <ImageBox
                      imgKey="page5_2"
                      imgSrc={images["page5_2"]}
                      onOpen={openFilePicker}
                      onUpload={handleImageUpload}
                      inputRef={(el) => (fileInputRefs.current["page5_2"] = el)}
                      className="aspect-[16/12]"
                    />
                  </div>
                  <ImageBox
                    imgKey="page5_3"
                    imgSrc={images["page5_3"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page5_3"] = el)}
                    className="flex-1 h-[400px]"
                  />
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

            {/* ═══ PAGE 6 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12 overflow-hidden">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-5 pointer-events-none translate-x-5 -translate-y-5">
                <img
                  src="https://zorbastays.com/android-chrome-512x512.png"
                  alt="img"
                  className="w-full h-full object-contain grayscale"
                />
              </div>
              <div className="ml-1 mt-6 flex flex-col">
                <DisplayText
                    value={formData.theTitle}
                    placeholder="The"
                    className="EBGaramond text-3xl text-gray-800 leading-tight max-w-[60%]"
                  />
                <DisplayText
                    value={formData.livingTitle}
                    placeholder="Living"
                    className="PlayfairDisplay text-4xl tracking-widest text-gray-800 uppercase max-w-[90%]"
                  />
              </div>
              <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
                <div>
                  <DisplayText
                    value={formData.livingDesc1}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                </div>
                <div>
                  <DisplayText
                    value={formData.livingDesc2}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                </div>
              </div>
              <div
                className="absolute left-12 right-12 bottom-20 h-[460px] border-2 border-gray-300 overflow-hidden"
              >
                {images.page6 ? (
                  <img
                    src={images.page6}
                    alt="Uploaded"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ImgPlaceholder />
                )}
              </div>
              <div className="absolute -bottom-16 left-12 flex gap-6">
                <div className="w-[1px] h-36 bg-gray-400"></div>
                <div className="w-[1px] h-36 bg-gray-400"></div>
              </div>
            </div>

            {/* ═══ PAGE 7 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-1">
                <div className="absolute top-4 right-1 z-20 flex flex-col items-end">
                  <DisplayText
                    value={formData.kitchenTitle}
                    placeholder="Kitchen & Dining..."
                    className="waterfall text-7xl text-gray-900 text-right max-w-[90%]"
                  />
                </div>
                <div className="flex flex-col space-y-6 w-full pt-20">
                  <ImageBox
                    imgKey="page7_1"
                    imgSrc={images["page7_1"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page7_1"] = el)}
                    className="h-[420px]"
                  />
                  <ImageBox
                    imgKey="page7_2"
                    imgSrc={images["page7_2"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page7_2"] = el)}
                    className="h-[420px]"
                  />
                </div>
              </div>
            </div>

            {/* ═══ PAGE 8 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col px-1 pt-0 relative">
                <div className="mb-8 ml-1 flex flex-col">
                  <DisplayText
                    value={formData.TheBedTitle}
                    placeholder="The"
                    className="EBGaramond text-3xl text-gray-800 leading-tight mt-2 w-fit"
                  />
                  <DisplayText
                    value={formData.bedroomTitle}
                    placeholder="BEDROOMS"
                    className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2 w-fit"
                  />
                </div>
                <div className="montserrat mt-6 w-full text-gray-600 tracking-wide text-[14px] leading-relaxed space-y-4">
                  <div>
                    <DisplayText
                    value={formData.BedDesc1}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                  </div>
                  <div>
                    <DisplayText
                    value={formData.BedDesc2}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                  </div>
                </div>
                <ImageBox
                  imgKey="page8"
                  imgSrc={images["page8"]}
                  onOpen={openFilePicker}
                  onUpload={handleImageUpload}
                  inputRef={(el) => (fileInputRefs.current["page8"] = el)}
                  className="mt-5 w-full h-[450px]"
                />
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

            {/* ═══ PAGE 9 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-1">
                <div className="flex flex-col space-y-6 w-full">
                  <ImageBox
                    imgKey="page9_1"
                    imgSrc={images["page9_1"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page9_1"] = el)}
                    className="h-[450px]"
                  />
                  <ImageBox
                    imgKey="page9_2"
                    imgSrc={images["page9_2"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page9_2"] = el)}
                    className="h-[420px]"
                  />
                </div>
              </div>
            </div>

            {/* button 1*/}
            {dynamicPages1.map((page) => renderDynamicLayout(page))}

            <div className="flex items-center justify-between w-full max-w-[800px]">
              <div>
                {dynamicPages1.length > 0 && (
                  <button
                    onClick={() => {
                      const confirmChange = window.confirm(
                        "Are you sure you want to change layout?",
                      );

                      if (confirmChange) {
                        const lastPage =
                          dynamicPages1[dynamicPages1.length - 1];
                        setEditingPageId(lastPage.id);
                        setShowLayoutPopup(true);
                      }
                    }}
                    className="border border-green-700 text-green-700 px-4 py-2 rounded-full font-semibold hover:scale-95 transition-all ease-linear duration-200"
                  >
                    Change Layout
                  </button>
                )}
              </div>
              <div className="">
                <button
                  onClick={() => openPopup("afterPage9")}
                  className="bg-green-800 text-white px-6 py-2 rounded-full font-semibold hover:scale-95 transition-all ease-linear duration-200"
                >
                  + Add Page
                </button>
              </div>
            </div>

            {/* --- LAYOUT SELECTION POPUP --- */}
            {showLayoutPopup && (
              <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-[100] p-5">
                <div className="bg-white rounded-2xl p-8 max-w-3xl w-full">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                      Choose a Layout
                    </h2>
                    <button onClick={() => setShowLayoutPopup(false)}>
                      <IoMdClose size={28} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div
                      onClick={() => {
                        if (editingPageId) {
                          handleLayoutChangeFromPopup("layout1");
                        } else {
                          addLayoutPage("layout1");
                        }
                      }}
                      className="cursor-pointer group"
                    >
                      <div className="border-2 border-gray-200 rounded-lg p-2 group-hover:border-green-600 transition-all">
                        <div className="bg-gray-100 h-40 flex flex-col gap-2 p-2">
                          <div className="bg-gray-300 h-1/2 w-full rounded"></div>
                          <div className="bg-gray-300 h-1/2 w-full rounded"></div>
                        </div>
                      </div>
                      <p className="text-center mt-3 font-medium">Layout 1</p>
                    </div>

                    <div
                      onClick={() => {
                        if (editingPageId) {
                          handleLayoutChangeFromPopup("layout2");
                        } else {
                          addLayoutPage("layout2");
                        }
                      }}
                      className="cursor-pointer group"
                    >
                      <div className="border-2 border-gray-200 rounded-lg p-2 group-hover:border-green-600 transition-all">
                        <div className="bg-gray-100 h-40 flex flex-col gap-2 p-2">
                          <div className="bg-gray-300 h-[45%] w-full rounded"></div>
                          <div className="flex gap-2 h-[45%]">
                            <div className="bg-gray-300 flex-1 rounded"></div>
                            <div className="bg-gray-300 flex-1 rounded"></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-center mt-3 font-medium">Layout 2</p>
                    </div>

                    <div
                      onClick={() => {
                        if (editingPageId) {
                          handleLayoutChangeFromPopup("layout3");
                        } else {
                          addLayoutPage("layout3");
                        }
                      }}
                      className="cursor-pointer group"
                    >
                      <div className="border-2 border-gray-200 rounded-lg p-2 group-hover:border-green-600 transition-all">
                        <div className="bg-gray-100 h-40 flex flex-col gap-2 p-2">
                          <div className="bg-gray-300 h-[45%] w-full rounded"></div>
                          <div className="flex gap-2 h-[45%] items-start">
                            <div className="bg-gray-300 flex-1 h-[70%] rounded"></div>
                            <div className="bg-gray-300 flex-1 h-full rounded"></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-center mt-3 font-medium">Layout 3</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ═══ PAGE 15 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-10">
              <div className="w-full h-full flex flex-col relative pt-10 px-1">
                <div className="absolute top-0 left-6 z-20 flex items-center w-full">
                  <DisplayText
                    value={formData.CommonAreas}
                    placeholder="Common Areas"
                    className="waterfall text-7xl text-gray-800 -ml-6 p-1 w-auto min-w-[350px] max-w-[800px]" style={{ width: `${Math.max(200, (formData.CommonAreas?.length || 14) * 22)}px` }}
                  />
                  <div className="flex-1 h-[1px] bg-gray-400"></div>
                </div>
                <div className="absolute top-24 left-3 w-[1px] h-[970px] bg-gray-400"></div>
                <div className="flex flex-col space-y-4 w-full h-[950px] pt-28 pl-16">
                  <ImageBox
                    imgKey="page15_1"
                    imgSrc={images["page15_1"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page15_1"] = el)}
                    className="flex-1"
                  />
                  <ImageBox
                    imgKey="page15_2"
                    imgSrc={images["page15_2"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page15_2"] = el)}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* ═══ PAGE 16 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-16 px-1">
                <div className="flex flex-col space-y-6 w-full">
                  <ImageBox
                    imgKey="page16_1"
                    imgSrc={images["page16_1"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page16_1"] = el)}
                    className="h-[450px]"
                  />
                  <ImageBox
                    imgKey="page16_2"
                    imgSrc={images["page16_2"]}
                    onOpen={openFilePicker}
                    onUpload={handleImageUpload}
                    inputRef={(el) => (fileInputRefs.current["page16_2"] = el)}
                    className="h-[420px]"
                  />
                </div>
              </div>
            </div>

            {/* button 2 */}
            {dynamicPages2.map((page) => renderDynamicLayout(page))}

            <div className="flex items-center justify-between w-full max-w-[800px]">
              <div>
                {" "}
                {dynamicPages2.length > 0 && (
                  <button
                    onClick={() => {
                      const confirmChange = window.confirm(
                        "Are you sure you want to change layout?",
                      );

                      if (confirmChange) {
                        const lastPage =
                          dynamicPages2[dynamicPages2.length - 1];
                        setEditingPageId(lastPage.id);
                        setShowLayoutPopup(true);
                      }
                    }}
                    className="border border-green-700 text-green-700 px-6 py-2 rounded-full font-semibold hover:scale-95 transition-all ease-linear duration-200"
                  >
                    Change Layout
                  </button>
                )}
              </div>
              <div className="">
                <button
                  onClick={() => openPopup("afterPage16")}
                  className="bg-green-800 text-white px-6 py-2 rounded-full font-semibold hover:scale-95 transition-all ease-linear duration-200"
                >
                  + Add Page
                </button>
              </div>
            </div>

            {/* ═══ PAGE 21 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col px-1 pt-16 relative">
                <div className="mb-12">
                  <DisplayText
                    value={formData.Destination}
                    placeholder="Feel Every Destination"
                    className="text-4xl PlayfairDisplay text-gray-800 w-full"
                  />
                  <DisplayText
                    value={formData.DestinationDesc}
                    placeholder="Start Writing..."
                    className="w-full p-2 mt-5"
                  />
                  <div className="relative w-full h-40 mt-5 overflow-hidden rounded-sm flex flex-col items-center justify-center gap-3">
                    <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>
                    <div className="relative z-10 w-[80%] text-center">
                      <DisplayText
                    value={formData.travelTitle}
                    placeholder="Check Travel Guide for Your Stay"
                    className="text-2xl font-bold text-gray-800 text-center w-full"
                  />
                    </div>
                    <div className="relative z-10 w-auto text-center">
                      <DisplayText
                    value={formData.travelLink}
                    placeholder="Add link"
                    className="text-sm px-3 py-1 bg-black text-white text-center print:hidden"
                  />
                    </div>
                  </div>
                </div>
                <div>
                  <DisplayText
                    value={formData.Service}
                    placeholder="Concierge at Your Service"
                    className="text-4xl PlayfairDisplay text-gray-800 w-full"
                  />
                  <DisplayText
                    value={formData.ServiceDesc}
                    placeholder="Start Writing..."
                    className="w-full p-2 mt-5"
                  />
                  <div className="relative w-full h-40 mt-5 overflow-hidden rounded-sm flex flex-col items-center justify-center gap-3">
                    <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>
                    <div className="relative z-10 w-[80%] text-center">
                      <DisplayText
                    value={formData.conciergeTitle}
                    placeholder="Explore Concierge Services"
                    className="text-2xl font-bold text-gray-800 text-center w-full"
                  />
                    </div>
                    <div className="relative z-10 w-auto text-center">
                      <DisplayText
                    value={formData.conciergeLink}
                    placeholder="Add link"
                    className="text-sm px-3 py-1 bg-black text-white text-center print:hidden"
                  />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══ PAGE 22 ═══ */}
            <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative p-12">
              <div className="w-full h-full flex flex-col relative pt-10 px-8">
                <div className="absolute top-10 right-12 z-20 flex items-center justify-end w-full">
                  <div className="flex-1 h-[1px] bg-gray-400"></div>
                  <span className="waterfall text-8xl text-gray-800 pl-6">
                    About Zorba
                  </span>
                </div>
                <div className="absolute top-32 -bottom-12 right-12 w-[1.5px] bg-gray-400"></div>
                <div className="flex flex-col justify-center h-full max-w-[95%] pr-16 pl-8 pt-[350px]">
                  <DisplayText
                    value={formData.nature}
                    placeholder="Find your self in nature."
                    className="text-4xl PlayfairDisplay text-gray-800 mb-1"
                  />
                  <div
                    className="montserrat flex flex-col space-y-3 text-gray-800 text-[15px] tracking-widest text-justify"
                    style={{ wordSpacing: "1px" }}
                  >
                    <DisplayText
                    value={formData.natureDesc1}
                    placeholder="Start Writing..."
                    className="w-full p-2 mt-3"
                  />
                    <DisplayText
                    value={formData.natureDesc2}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                    <DisplayText
                    value={formData.natureDesc3}
                    placeholder="Start Writing..."
                    className="w-full p-2"
                  />
                  </div>
                </div>
              </div>
            </div>

            {/* ═══ PAGE 23 ═══ */}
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
                    <span className="waterfall text-8xl block">
                      Indulge in the extraordinary;
                    </span>
                    <span className="waterfall text-7xl block">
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

          {/* BUTTONS */}
          <div className="flex justify-center mt-8">
          <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
            
            <button className="px-6 z-30 py-2 bg-gray-800 rounded-lg text-center text-white relative hover:scale-95 after:-z-20 after:absolute after:h-1 after:w-1 after:bg-gray-700 after:left-5 overflow-hidden after:bottom-0 after:translate-y-full after:rounded-md after:hover:scale-[300] after:hover:transition-all after:hover:duration-700 after:transition-all after:duration-700 transition-all duration-700 text-sm">
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="px-6 z-30 py-2 bg-green-900 rounded-lg text-center text-white relative hover:scale-95 after:-z-20 after:absolute after:h-1 after:w-1 after:bg-green-700 after:left-5 overflow-hidden after:bottom-0 after:translate-y-full after:rounded-md after:hover:scale-[300] after:hover:transition-all after:hover:duration-700 after:transition-all after:duration-700 transition-all duration-700 text-sm"
            >
              Save
            </button>

          </div>
        </div>
        </div>
      </main>
    </div>
  );
};

export default BrochurePDF;