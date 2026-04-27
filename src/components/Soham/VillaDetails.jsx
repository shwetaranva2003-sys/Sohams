import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../Home/Home.css";
import Header from "../Header/Header";
import ShortFooter from "../ShortFooter/ShortFooter";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FiShare2 } from "react-icons/fi";
import { FaRegBuilding } from "react-icons/fa";
import { RiContactsLine } from "react-icons/ri";
import {
  VillaImages,
  villaAmenities,
  API_URL,
  nearbyServices,
  SafetyAndHygiene,
  // PropertyStarRating,
  PropertyReviews,
  PropertyBrochures,
} from "../../Config";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { IoCloseCircle } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { DateRange } from "react-date-range";
import format from "date-fns/format";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import axios from "axios";
import moment from "moment";

const FullScreenViewer = ({
  photos,
  selectedPhotoIndex,
  onClose,
  onNext,
  onPrev,
}) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        onPrev();
      } else if (event.key === "ArrowRight") {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onPrev, onNext, onClose]);

  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black opacity-75"
        onClick={onClose}
      ></div>
      <div className="relative flex h-[85%] w-[75%] lg:mt-[5%] z-20 rounded-xl">
        <div className="w-full h-full max-w-full max-h-full">
          <button
            className="absolute top-4 right-4 text-white text-xl"
            onClick={onClose}
            name="close_btn"
          >
            <IoCloseCircle />
          </button>
          <img
            src={photos[selectedPhotoIndex].src}
            alt={`Full-Screen ${selectedPhotoIndex}`}
            className="w-full h-full rounded-2xl"
          />
          {photos.length > 1 && (
            <>
              <button
                className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white text-xl"
                onClick={onPrev}
                name="previous_btn"
              >
                <IoIosArrowDropleftCircle />
              </button>
              <button
                className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white text-xl"
                onClick={onNext}
                name="next_btn"
              >
                <IoIosArrowDroprightCircle />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const VillaDetails = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const navigate = useNavigate();

  const handleShowMap = () => {
    window.open(`${villaDetails.mapLink}`);
  };

  const location = useLocation();
  const check_in = new Date(location.state?.check_in || "");
  const check_out = new Date(location.state?.check_out || "");
  const villaDetails = location.state?.villaDetails || "";
  const villaName = villaDetails.villaName;
  const [facilities, setFacilities] = useState([]);

  useEffect(() => {
    fetch(API_URL + `/facilities/${villaName}`)
      .then((response) => response.json())
      .then((data) => setFacilities(data))
      .catch((error) => console.error("Error fetching facilities:", error));
  }, [villaName]);

  const [formData, setFormData] = useState({
    Contact_Advisor: "",
  });

  function extractVideoId(url) {
    const videoIdMatch = url.match(
      /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|embed)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
    return videoIdMatch ? videoIdMatch[1] : null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (name === "Contact_Advisor") {
      if (value === "call") {
        handleCallClick();
      } else if (value === "message") {
        handleMessageClick();
      }
      setFormData({
        ...formData,
        Contact_Advisor: "",
      });
    }
  };

  const handleCallClick = () => {
    window.location.href = "tel:++918866262368";
  };

  const handleMessageClick = () => {
    const phoneNumber = "+918866262368";
    const details = `Hello, I am interested in ${villaDetails.villaName}. Please provide more details.`;
    const message = encodeURIComponent(details);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleCheckout = () => {
    navigate("/Checkout", {
      state: {
        villaDetails: villaDetails,
        check_in: newDatesSelected
          ? range[0].startDate.toLocaleDateString() // Pass newly selected check-in date
          : check_in.toLocaleDateString(), // Pass the old check-in date if no new selection
        check_out: newDatesSelected
          ? range[0].endDate.toLocaleDateString() // Pass newly selected check-out date
          : check_out.toLocaleDateString(), // Pass the old check-out date if no new selection
        customPrice,
      },
    });
  };

  const handleShareClick = () => {
    const message = `Check out this amazing villa: ${villaDetails.villaName} located near ${villaDetails.nearby_beach}.\nClick here:sohamvillas.com/book-villa `;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  const [showAll, setShowAll] = useState(false);

  const displayedAmenities = showAll
    ? villaAmenities[villaName]
    : villaAmenities[villaName].slice(0, 4);

  const safety =
    SafetyAndHygiene && SafetyAndHygiene[villaName]
      ? SafetyAndHygiene[villaName]
      : VillaImages["VILLA CELEBRATION"];

  const NearbyServices = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 3,
    },
    desktop: {
      breakpoint: { max: 3000, min: 900 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 900, min: 464 },
      items: 1,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  const CustomLeftArrow = ({ onClick }) => {
    return (
      <button
        onClick={onClick}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
        name="previous_btn"
      >
        &#8592;
      </button>
    );
  };

  const CustomRightArrow = ({ onClick }) => {
    return (
      <button
        onClick={onClick}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
        name="next_btn"
      >
        &#8594;
      </button>
    );
  };

  const nearbyServicesCards =
    nearbyServices && nearbyServices[villaName]
      ? nearbyServices[villaName]
      : [];

  const renderStars = (count) => {
    return "★".repeat(count);
  };

  const [isHandle_photos, setHandle_photos] = useState(false);

  const openPopup_photo = () => {
    setHandle_photos(true);
  };

  const closePopup_photos = () => {
    setHandle_photos(false);
  };

  const photos =
    VillaImages && VillaImages[villaName]
      ? VillaImages[villaName]
      : VillaImages["VILLA CELEBRATION"];

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  const [lockedIntoView, setLockedIntoView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        const scrollY = window.scrollY + window.innerHeight;
        const targetY = ref.current.getBoundingClientRect().bottom;

        if (scrollY >= targetY) {
          setLockedIntoView(true);
        } else {
          setLockedIntoView(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const openFullScreenViewer = (index) => {
    setSelectedPhotoIndex(index);
  };

  const closeFullScreenViewer = () => {
    setSelectedPhotoIndex(null);
  };

  const nextPhoto = () => {
    setSelectedPhotoIndex((prevIndex) => (prevIndex + 1) % photos.length);
  };

  const prevPhoto = () => {
    setSelectedPhotoIndex((prevIndex) =>
      prevIndex === 0 ? photos.length - 1 : prevIndex - 1
    );
  };

  const [Calendar, setCalendar] = useState(false);

  const openForm_Calendar = () => {
    setCalendar(true);
  };

  const closeForm_Calendar = () => {
    setCalendar(false);
  };

  const [range, setRange] = useState([
    {
      startDate: check_in,
      endDate: check_out,
      key: "selection",
    },
  ]);

  const [newDatesSelected, setNewDatesSelected] = useState(false); // Flag to track new date selection

  const handleDateChange = (item) => {
    // Adjust the selected dates to the local time zone
    const startDate = new Date(item.selection.startDate);
    const endDate = new Date(item.selection.endDate);

    // Normalize the dates by removing the time portion
    startDate.setHours(12, 0, 0, 0);
    endDate.setHours(12, 0, 0, 0);

    // Update the range with adjusted local dates
    setRange([
      {
        startDate: startDate,
        endDate: endDate,
        key: "selection",
      },
    ]);

    setNewDatesSelected(true); // Mark that new dates have been selected
  };

  const [setOpen] = useState(false);

  const refOne = useRef(null);

  const hideOnEscape = useCallback(
    (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    },
    [setOpen]
  );

  const hideOnClickOutside = useCallback(
    (e) => {
      if (refOne.current && !refOne.current.contains(e.target)) {
        setOpen(false);
      }
    },
    [setOpen]
  );

  useEffect(() => {
    document.addEventListener("keydown", hideOnEscape, true);
    document.addEventListener("click", hideOnClickOutside, true);
  }, [hideOnClickOutside, hideOnEscape]);

  const [availability, setAvailability] = useState([]);
  const [isLoading, setIsLoading] = useState();
  const checkAvailability = async (startDate, endDate) => {
    setIsLoading(true);
    if (!startDate || !endDate) {
      console.error("Invalid date range");
      return;
    }

    const response = await fetch(
      API_URL +
        `/bookingAvailabilityController?startDate=${
          startDate.toISOString().split("T")[0]
        }&endDate=${endDate.toISOString().split("T")[0]}`
    );
    const data = await response.json();
    setAvailability(data.availability);
    setIsLoading(false);
  };

  const getVillaAvailability = (villaId) => {
    const villa = availability.find((avail) => avail.villaId === villaId);
    return villa ? villa.available : 0;
  };

  useEffect(() => {
    checkAvailability(range[0].startDate, range[0].endDate);
  }, [range]);

  const [monthlyAvailability, setMonthlyAvailability] = useState([]);
  const [loadingStatus, setLoadingStatus] = useState(false);

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const checkAllUpcomingMonthsAvailability = useCallback(
    async (startDate, numMonths) => {
      setLoadingStatus(true);
      const allAvailabilityData = [];

      for (let i = 0; i < numMonths; i++) {
        const currentDate = new Date(startDate);
        currentDate.setMonth(currentDate.getMonth() + i); // Move to the next month

        const month = currentDate.getMonth(); // Get the month (0-11)
        const year = currentDate.getFullYear(); // Get the year

        // Calculate the number of days in the current month
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        // Generate an array of promises for each date's availability request in the month
        const availabilityPromises = Array.from(
          { length: daysInMonth },
          (_, day) => {
            const date = new Date(year, month, day + 1);
            const formattedDate = formatDate(date);

            return fetch(
              API_URL +
                `/bookingAvailabilityController?startDate=${formattedDate}&endDate=${formattedDate}`
            )
              .then((response) => response.json())
              .then((data) => ({
                date: formattedDate,
                availability: data.availability,
              }))
              .catch((error) => {
                console.error(
                  `Failed to fetch availability for ${formattedDate}:`,
                  error
                );
                return { date: formattedDate, availability: [] }; // Return empty availability in case of an error
              });
          }
        );

        // Fetch availability for the current month in parallel
        const monthAvailabilityData = await Promise.all(availabilityPromises);
        allAvailabilityData.push(...monthAvailabilityData);
      }

      setMonthlyAvailability(allAvailabilityData);
      setLoadingStatus(false);
    },
    []
  );

  const findVillaAvailability = (villaId, date) => {
    const dayAvailability = monthlyAvailability.find(
      (avail) => avail.date === date
    );
    if (!dayAvailability) return 0;
    const villa = dayAvailability.availability.find(
      (avail) => avail.villaId === villaId
    );
    return villa ? villa.available : 0;
  };

  const renderDayContent = (date) => {
    const formattedDate = formatDate(date);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date < today) {
      return <span>{date.getDate()}</span>;
    }

    const isAvailable = findVillaAvailability(villaDetails.id, formattedDate);

    return (
      <div style={{ position: "relative" }}>
        <span>{date.getDate()}</span>
        <div
          style={{
            height: "2px",
            width: "14px",
            borderRadius: "5px",
            background: isAvailable ? "transparent" : "gray",
            position: "absolute",
            bottom: 29,
            left: "50%",
            transform: "translateX(-50%)",
            fontWeight: "bold",
          }}
        ></div>
      </div>
    );
  };

  useEffect(() => {
    const currentDate = new Date(); // Current date
    const numUpcomingMonths = 4; // Change this value to fetch more months, e.g., 24 for 2 years

    checkAllUpcomingMonthsAvailability(currentDate, numUpcomingMonths);
  }, [checkAllUpcomingMonthsAvailability]);

  const [customPrices, setCustomPrices] = useState({});

  useEffect(() => {
    const fetchCustomPrices = async () => {
      try {
        const response = await axios.get(`${API_URL}/custom-price`);
        if (response.status === 200) {
          const priceMap = {};
          response.data.forEach((item) => {
            const formattedDate = moment(item.date).utc().format("YYYY-MM-DD");
            if (!priceMap[item.id]) {
              priceMap[item.id] = {};
            }
            priceMap[item.id][formattedDate] = item.price;
          });
          setCustomPrices(priceMap);
        } else {
          console.error("Error fetching custom prices");
        }
      } catch (error) {
        console.error("Error fetching data from custom-price API:", error);
      }
    };
    fetchCustomPrices();
  }, []);

  const customPrice = { value: villaDetails.price }; // Initial default price

  const getApplicablePrice = () => {
    const startDate = new Date(range[0].startDate);
    const endDate = new Date(range[0].endDate);
    const currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      const formattedDate = currentDate.toISOString().split("T")[0];
      if (customPrices[villaDetails.id]?.[formattedDate]) {
        return customPrices[villaDetails.id][formattedDate]; // Return the applicable price
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return villaDetails.price; // Return default price if no custom price found
  };

  // Update customPrice.value by calling getApplicablePrice
  customPrice.value = getApplicablePrice();

  const [villas, setVillas] = useState([]);

  const fetchRooms = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL + "/roomsController");
      const data = await response.json();
      setVillas(data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching rooms:", error);
      setIsLoading(false);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const CustomLeftArrow2 = ({ onClick }) => {
    return (
      <button
        onClick={onClick}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
        name="previous_btn"
      >
        &#8592;
      </button>
    );
  };

  const CustomRightArrow2 = ({ onClick }) => {
    return (
      <button
        onClick={onClick}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
        name="next_btn"
      >
        &#8594;
      </button>
    );
  };

  const OtherProperties = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 1536 }, // 2xl and above
      items: 5,
    },
    xlDesktop: {
      breakpoint: { max: 1536, min: 1280 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 1280, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 768 },
      items: 3,
    },
    sm: {
      breakpoint: { max: 768, min: 640 },
      items: 2,
    },
    xs: {
      breakpoint: { max: 640, min: 0 },
      items: 2,
    },
  };

  const otherPropertiesCards = villas && villas.length > 0 ? villas : [];

  const reviews = PropertyReviews[villaName];

  const [numToShow, setNumToShow] = useState(4);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const showMoreReviews = () => {
    setNumToShow(reviews.length);
    setShowAllReviews(true);
  };

  const showLessReviews = () => {
    setNumToShow(4);
    setShowAllReviews(false);
  };

  const hasReviews = reviews.length > 0;

  const [readMore_houseRules, setReadMore_houseRules] = useState(false);

  const houseRules = [
    "Check-in is available from 1:00 pm to 2:00 pm on the day of arrival, while check-out is at 10:00 am on the day of departure. Requests for early check-in or late check-out will be accommodated based on availability and require management approval.",
    "Guests must settle the full payment for their stay at check-in, either in cash or via bank transfer.",
    "A security deposit of INR 20,000 is required at the time of booking. This amount will be refunded within 7 business days following check-out.",
    "All guests are required to present valid national photographic identification (such as a Passport, OCI Card, Voter ID, or Driving License) along with a contact number during check-in. Copies of these documents will be made.",
    "Guests are responsible for their personal belongings and valuables. Please ensure they are stored securely, as SOHAM VILLAS and its staff cannot be held liable for any loss or theft during your stay.",
    "As per Goa Police guidelines, loud music is not permitted outdoors after 10:00 pm and indoors after 11:00 pm.",
    "Smoking is strictly prohibited inside the villa. Guests may smoke in designated outdoor areas, including the balcony, terrace, garden, or poolside. Please use ashtrays and dispose of cigarette butts responsibly.",
    "Engaging in any commercial activities, such as business or manufacturing, on the property is not allowed. The villa is intended solely for residential use. ",
    "Any damage to the property, including gardens, furnishings, or equipment, will be charged to the guest. All waste must be disposed of in the designated bins.",
    "Children must be supervised at all times, especially near the swimming pool. Guests under the influence of alcohol are not permitted to enter the pool. Soham Villas will not be responsible for any injuries or accidents. ",
    "Visitors who are not registered guests of Soham Villas are not permitted to stay overnight. ",
    "No animals of any kind are allowed on the property.",
    "The use, possession, or sale of narcotics is strictly forbidden under Goa's anti-narcotics laws. Any breach of this policy will result in immediate eviction from the property and potential legal action. ",
    "Our staff will not accept rude or inappropriate behaviour from guests. Please refrain from disrupting the daily housekeeping or routines of our team members.",
    "Guests will receive one key upon check-in, which must be returned at check-out. Any loss or damage to the key will result in a charge of INR 4,500. Personal locks are not allowed on the property.",
    "Fires are not allowed anywhere on the villa premises. Drying or airing clothing in visible outdoor areas is prohibited.",
    "Hazardous items such as gas cylinders, firearms, or flammable fuels are not permitted on the property.",
    "Stag bookings are not allowed at Soham Villas.",
    "For any additional items or requests, our staff is here to assist you.",
  ];

  const visibleHouseRules = readMore_houseRules
    ? houseRules
    : houseRules.slice(0, 2);

  const [readMore_cancellationPolicy, setReadMore_cancellationPolicy] =
    useState(false);

  const cancellationPolicy = [
    "100% refund on the total booking amount will be given if the booking is cancelled 45 days before the check in date.",
    "75% refund on the total booking amount will be given if the booking is cancelled 30-44 days before the check in date.",
    "50% refund on the total booking amount will be given if booking is cancelled 29-15 days before the check in date.",
    "No refund will be given if booking is cancelled less than 15 days before the check in date.",
  ];

  const visibleCancellationPolicy = readMore_cancellationPolicy
    ? cancellationPolicy
    : cancellationPolicy.slice(0, 2);

  const brochure = PropertyBrochures[villaName]?.[0] || "";

  return (
    <div>
      <Header />
      <br />
      {isLoading ? (
        <div className="fixed top-0 pt-5 left-0 w-full h-full flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
        </div>
      ) : null}
      <div className="bg-[#FAFAFA] pt-[12%] lg:pt-[5.5em] 2xl:pt-[6%]">
        <div className="text-[14px] md:text-xl lg:text-[16px] 2xl:text-2xl leading-6 md:leading-8 lg:leading-7 2xl:leading-10">
          {/* Images grid for small screen starts from here */}
          <div className="mx-[8%] mb-[5%] lg:hidden">
            <Slider {...settings}>
              {photos.map((photo, index) => (
                <div key={index} className="">
                  <img
                    src={photo.src}
                    alt={`Img ${index + 1}`}
                    className={`rounded-xl`}
                    onClick={openPopup_photo}
                  />
                </div>
              ))}
            </Slider>

            {isHandle_photos && (
              <>
                <div
                  className="overlay_Photos"
                  onClick={closePopup_photos}
                ></div>
                <div className="popup_form_Photos">
                  <span className="close_Photos" onClick={closePopup_photos}>
                    &times;
                  </span>

                  <div className="my-[2%] mx-[8%] lg:mx-[3%]">
                    <Slider {...settings}>
                      {photos.slice(4).map((photo, index) => (
                        <div key={index} className="">
                          <img
                            src={photo.src}
                            alt={`Img ${index + 1}`}
                            className={`rounded-xl`}
                          />
                        </div>
                      ))}
                    </Slider>
                  </div>
                </div>
              </>
            )}
          </div>
          {/* Images grid for small screen ends here */}

          {/* Images grid for large screen starts from here */}
          <div className="mx-[3%] hidden lg:block">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="m-[2%]">
                <img
                  src={photos[0].src}
                  alt="Img"
                  className="skeleton2 rounded-xl cursor-pointer"
                  onClick={() => openFullScreenViewer(0)}
                />
              </div>

              <div className="grid grid-cols-2 m-[2%]">
                {photos.slice(1, 4).map((photo, index) => (
                  <div key={index} className="m-[2%]">
                    <img
                      src={photo.src}
                      alt={`Img ${index + 2}`}
                      className="skeleton2 rounded-xl cursor-pointer"
                      onClick={() => openFullScreenViewer(index + 1)}
                    />
                  </div>
                ))}

                {selectedPhotoIndex !== null && (
                  <div className="z-20">
                    <FullScreenViewer
                      photos={photos}
                      selectedPhotoIndex={selectedPhotoIndex}
                      onClose={closeFullScreenViewer}
                      onNext={nextPhoto}
                      onPrev={prevPhoto}
                    />
                  </div>
                )}

                <div className="relative m-[2%]">
                  <img
                    src={photos[4].src}
                    alt="Img"
                    className="w-full h-auto rounded-xl"
                  />
                  <div className="absolute inset-0 bg-black opacity-40 rounded-xl"></div>
                  {photos.slice(1, 4).map((photo, index) => (
                    <button
                      className="absolute inset-0 flex items-center justify-center"
                      onClick={() => openFullScreenViewer(index + 1)}
                      name="fullScreen_btn"
                    >
                      <div className="grid grid-cols-2 items-center text-white">
                        <p className="text-xl md:text-2xl 2xl:text-3xl font-semibold">
                          +
                        </p>
                        <p className="font-medium text-start">
                          <span className="text-[12px] md:text-sm 2xl:text-lg leading-4">
                            More
                          </span>
                          <br />
                          <span className="leading-4">Photos</span>
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* Images grid for large screen ends here */}

          <div className="mx-[8%] mt-[3%]">
            <div className="grid grid-cols-1 lg:grid-cols-2 ">
              <div className="mx-[2%] lg:w-[130%]">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="w-[80%] md:w-auto text-xl md:text-2xl 2xl:text-4xl font-semibold">
                      {villaDetails.villaName}
                    </p>

                    <button
                      className="text-[#333333] hover:underline text-[14px] md:text-xl lg:text-[16px] 2xl:text-2xl leading-6 md:leading-8 lg:leading-7 2xl:leading-10"
                      onClick={handleShowMap}
                      name="showMap_btn"
                    >
                      View on Map
                    </button>

                    {/* <p className="text-[12px] md:text-sm 2xl:text-lg leading-4">
                      {villaDetails.nearby_beach}
                    </p> */}
                  </div>

                  <div>
                    <div className="flex items-center -ml-[30%] lg:-ml-[20%]">
                      <a
                        href={brochure}
                        download
                        className={`${
                          brochure
                            ? "flex gap-2 text-lg md:text-xl 2xl:text-3xl hover:text-[#877d6f]"
                            : "hidden"
                        }`}
                      >
                        <LuDownload />
                        <span className="hidden lg:block text-sm">
                          Brochure
                        </span>
                      </a>

                      <hr
                        className={`${
                          brochure ? "bg-gray-300 h-5 w-[1px] mx-2" : "hidden"
                        }`}
                      />

                      <button
                        className="text-lg md:text-xl 2xl:text-3xl hover:scale-110 rounded-full focus:outline-none focus:ring-2 focus:ring-[#877D6F] focus:ring-opacity-50 active:outline-none active:ring-2 active:ring-[#877D6F] active:ring-opacity-50 p-[3%]"
                        onClick={handleShareClick}
                        name="share_btn"
                      >
                        <FiShare2 />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 my-[5%]">
                  {facilities.length > 0 &&
                    facilities.map((facility, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center bg-[#EFF0F2] m-[5%] py-[10%] rounded-lg"
                      >
                        <img
                          src={
                            facility.imgSrc &&
                            URL.createObjectURL(
                              new Blob([new Uint8Array(facility.imgSrc.data)])
                            )
                          }
                          alt={facility.alt}
                          className="h-8 w-8"
                        />
                        <p className="text-center mx-[2%] lg:mt-[12%] text-[12px] md:text-sm 2xl:text-lg">
                          {facility.text}
                        </p>
                      </div>
                    ))}
                </div>

                <div>
                  <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
                    Villa Description
                  </p>
                  <p className="text-[12px] md:text-sm lg:text-[16px] 2xl:text-lg leading-6 md:leading-7 2xl:leading-8 font-light my-[2%]">
                    {villaDetails.villaContent}
                  </p>
                </div>

                <div className="my-[5%]">
                  <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
                    Offered Amenities
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {displayedAmenities.length > 0 &&
                      displayedAmenities.map((amenity, index) => (
                        <div
                          key={index}
                          className="flex items-center my-[1%] lg:my-[2%]"
                        >
                          {amenity.icon}&nbsp;{amenity.text}
                        </div>
                      ))}
                  </div>
                  <button
                    onClick={() => setShowAll(!showAll)}
                    className="flex items-center mt-[2%] border-[1px] border-[#333333] rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
                    name="show_btn"
                  >
                    {showAll ? "Show Less Amenities" : "Show All Amenities"}
                  </button>
                </div>

                <div>
                  <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
                    Safety and Hygiene
                  </p>
                  <div className="grid grid-cols-1 lg:grid-cols-2 mt-[2%]">
                    {safety.map((safety, index) => (
                      <div key={index} className="flex items-center my-[2%]">
                        <img src={safety.src} alt="Img" className="h-5 w-4" />
                        &nbsp;{safety.text}
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={`${villaDetails.mapLink}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={
                      villaDetails.villaGmap &&
                      URL.createObjectURL(
                        new Blob([new Uint8Array(villaDetails.villaGmap.data)])
                      )
                    }
                    alt="Img"
                    className="my-[5%]"
                  />
                </a>

                <div>
                  <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
                    Nearby Attractions
                  </p>

                  <Carousel
                    responsive={NearbyServices}
                    infinite={true}
                    autoPlay={true}
                    autoPlaySpeed={4000}
                    transitionDuration={1000}
                    keyBoardControl={true}
                    // arrows={true}
                    customLeftArrow={<CustomLeftArrow />}
                    customRightArrow={<CustomRightArrow />}
                  >
                    {nearbyServicesCards.map((nearbyServicesCard, index) => (
                      <a
                        key={index}
                        href={nearbyServicesCard.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white shadow-md rounded-lg m-[5%] p-[3%] px-[8%] block"
                      >
                        <div className="my-auto">
                          <p className="font-semibold">
                            {nearbyServicesCard.name}
                          </p>
                          <p>{renderStars(nearbyServicesCard.rating)}</p>
                        </div>
                      </a>
                    ))}
                  </Carousel>

                  <button
                    className="flex items-center mt-[2%] border-[1px] border-[#333333] bg-[#333333] text-white hover:bg-transparent hover:text-[#333333] rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
                    onClick={handleShowMap}
                    name="showMap_btn"
                  >
                    Show On Map
                  </button>
                </div>

                <div>
                  {hasReviews && (
                    <>
                      <div className="my-[5%]">
                        <p className="flex items-center text-xl md:text-xl 2xl:text-3xl font-semibold">
                          Reviews &#9733; 5.0
                        </p>

                        <div className="mt-[3%]">
                          <div className="flex items-center my-[1%]">
                            Amenities
                            <div className="bg-black rounded h-[3px] w-[50px] ml-[100px] md:ml-[120px] lg:ml-[111px] 2xl:ml-[175px] mr-[10px]"></div>
                            5.0
                          </div>

                          <div className="flex items-center my-[1%]">
                            Hygiene
                            <div className="bg-black rounded h-[3px] w-[50px] ml-[113px] md:ml-[139px] lg:ml-[127px] 2xl:ml-[195px] mr-[10px]"></div>
                            5.0
                          </div>

                          <div className="flex items-center my-[1%]">
                            Communication
                            <div className="bg-black rounded h-[3px] w-[50px] ml-[57px] md:ml-[59px] lg:ml-[62px] 2xl:ml-[99px] mr-[10px]"></div>
                            5.0
                          </div>

                          <div className="flex items-center my-[1%]">
                            Location&nbsp;of&nbsp;Property
                            <div className="bg-black rounded h-[3px] w-[50px] ml-[30px] md:ml-[20px] lg:ml-[30px] 2xl:ml-[50px] mr-[10px]"></div>
                            5.0
                          </div>

                          <div className="flex items-center my-[1%]">
                            Value&nbsp;for&nbsp;Money
                            <div className="bg-black rounded h-[3px] w-[50px] ml-[59px] md:ml-[62px] lg:ml-[63px] 2xl:ml-[101px] mr-[10px]"></div>
                            5.0
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="grid grid-cols-1">
                          {reviews.slice(0, numToShow).map((review, index) => (
                            <div key={index} className="m-[2%] mx-0">
                              <div className="flex items-start">
                                <div className="text-2xl md:text-3xl">
                                  <FaUserCircle />
                                </div>
                                <p className="mx-[3%] lg:mx-[2%] leading-4 2xl:leading-6">
                                  <span className="font-semibold">
                                    {review.name}
                                  </span>{" "}
                                  <br />
                                  <span className="text-[12px] md:text-sm 2xl:text-lg leading-4">
                                    {review.date}
                                  </span>
                                </p>
                              </div>
                              <p className="text-[12px] md:text-sm 2xl:text-lg leading-4 font-light mt-[2%] lg:mt-[1%]">
                                {review.content}
                              </p>
                            </div>
                          ))}
                        </div>
                        {reviews.length > 4 && !showAllReviews && (
                          <button
                            onClick={showMoreReviews}
                            className="flex items-center mt-[2%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
                          >
                            Show All {reviews.length} Reviews
                          </button>
                        )}
                        {reviews.length > 4 && showAllReviews && (
                          <button
                            onClick={showLessReviews}
                            className="flex items-center mt-[2%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
                          >
                            Show Less Reviews
                          </button>
                        )}
                      </div>
                    </>
                  )}
                </div>

                <div className="my-[5%]">
                  <p className="text-xl md:text-xl 2xl:text-3xl font-semibold mb-[1%] lg:mb-0">
                    House Rules
                  </p>

                  <div className="text-[12px] md:text-sm 2xl:text-lg leading-4">
                    {visibleHouseRules.map((rule, index) => (
                      <div key={index} className="my-[2%]">
                        ∙ {rule}
                      </div>
                    ))}
                  </div>

                  <button
                    className="flex items-center mt-[3%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
                    name="readMore_btn"
                    onClick={() => setReadMore_houseRules(!readMore_houseRules)}
                  >
                    {readMore_houseRules ? "Read Less" : "Read More"}
                  </button>
                </div>

                <div className="my-[5%]">
                  <p className="text-xl md:text-xl 2xl:text-3xl font-semibold mb-[1%] lg:mb-0">
                    Cancellation Policy
                  </p>

                  <div className="text-[12px] md:text-sm 2xl:text-lg leading-4">
                    {visibleCancellationPolicy.map((rule, index) => (
                      <div key={index} className="my-[2%]">
                        ∙ {rule}
                      </div>
                    ))}
                  </div>

                  <button
                    className="flex items-center mt-[3%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
                    name="readMore_btn"
                    onClick={() =>
                      setReadMore_cancellationPolicy(
                        !readMore_cancellationPolicy
                      )
                    }
                  >
                    {readMore_cancellationPolicy ? "Read Less" : "Read More"}
                  </button>
                </div>
              </div>

              <div className="mt-[5%] lg:mt-0 lg:ml-[40%] z-10">
                <div
                  ref={ref}
                  className={`${
                    lockedIntoView ? "sticky top-24 2xl:top-28" : ""
                  }`}
                >
                  <div className="bg-white fixed bottom-1 left-2 right-2 lg:left-auto lg:-translate-x-0 lg:static shadow-custom lg:mx-[2%] p-[3%] rounded-lg">
                    <div className="flex items-center justify-center text-center px-[1%] lg:px-[3%] border rounded lg:mb-[4%]">
                      <button
                        className="text-center 2xl:text-lg leading-6"
                        onClick={openForm_Calendar}
                        name="checkIn_checkOut_btn"
                      >
                        <label className="text-sm 2xl:text-lg text-[#877D6F]">
                          CHECK - IN & CHECK - OUT
                        </label>
                        <br />
                        {`${range[0].startDate.toLocaleDateString(
                          "en-GB"
                        )} - ${range[0].endDate.toLocaleDateString("en-GB")}  `}
                      </button>

                      {Calendar && (
                        <>
                          <div
                            className="overlay_calendar"
                            onClick={closeForm_Calendar}
                          ></div>
                          <div className="popupForm_calendar">
                            <span
                              className="close_calendar"
                              onClick={closeForm_Calendar}
                            >
                              &times;
                            </span>
                            <p className="text-left">
                              <b>CALENDAR</b>
                            </p>
                            <br />
                            <div>
                              <div className="calendarWrap bg-transparent outline-none rounded border">
                                <input
                                  value={`${format(
                                    range[0].startDate,
                                    "dd/MM/yyyy"
                                  )} - ${format(
                                    range[0].endDate,
                                    "dd/MM/yyyy"
                                  )}`}
                                  readOnly
                                  className="inputBox bg-transparent w-[100%] text-center outline-none h-8 lg:h-9 2xl:h-12"
                                  onClick={() => setOpen((open) => !open)}
                                />

                                <div className="calendar_bg shadow-custom -ml-0">
                                  {loadingStatus ? (
                                    <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
                                      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
                                    </div>
                                  ) : null}
                                  <DateRange
                                    ranges={range}
                                    onChange={handleDateChange}
                                    showDateDisplay={true}
                                    moveRangeOnFirstSelection={false}
                                    dayContentRenderer={renderDayContent}
                                    rangeColors={["#bab5ad"]}
                                    minDate={new Date()}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    <p className="text-base md:text-xl 2xl:text-3xl font-semibold">
                      {/* <span className="text-[10px] md:text-sm 2xl:text-lg text-gray-900 font-thin lg:-mb-[3%]">
                        Starting from
                      </span>
                      <br /> */}
                      {new Intl.NumberFormat("en-IN").format(
                        getApplicablePrice()
                      )}
                      /- PER NIGHT
                    </p>
                    <p className="text-gray-800 text-[10px] md:text-sm 2xl:text-lg leading-4">
                      (*Exclusive of taxes)
                    </p>

                    <hr className="mb-[3%] lg:my-[2%]" />

                    <p className="text-gray-800 text-[12px] md:text-sm 2xl:text-lg leading-4">
                      Taxes: 18%
                    </p>

                    {getVillaAvailability(villaDetails.id) > 0 ? (
                      <button
                        className="flex items-center my-[1%] md:my-[4%] w-full justify-center border-[1px] border-[#333333] bg-[#333333] text-white hover:bg-transparent hover:text-[#333333] rounded-full px-[4%] py-[0.5%] text-sm md:text-[14px] 2xl:text-2xl"
                        onClick={handleCheckout}
                        name="reserveNoew_btn"
                      >
                        Reserve Now
                      </button>
                    ) : (
                      <button
                        className="bg-[#656970] my-[4%] w-full justify-center text-white rounded-full mt-[2%] px-[6%] py-[1.2%] text-[12px] md:text-sm 2xl:text-lg leading-4 cursor-default"
                        name="soldOut_btn"
                      >
                        SOLD OUT
                      </button>
                    )}

                    <hr className="my-[3%] lg:my-[2%]" />

                    <div className="flex flex-wrap lg:justify-between gap-5 lg:gap-2">
                      <button
                        className="flex items-center text-[12px] md:text-sm 2xl:text-lg leading-4"
                        onClick={() => navigate("/contact-us")}
                        name="propertyInquiry_btn"
                      >
                        <FaRegBuilding />
                        &nbsp;Property&nbsp;Inquiry
                      </button>

                      <div className="flex items-center gap-1 text-[12px] md:text-sm 2xl:text-lg leading-4">
                        <RiContactsLine className="" />

                        <select
                          className="select_style bg-white outline-none md:text-right cursor-pointer"
                          name="Contact_Advisor"
                          value={formData.Contact_Advisor}
                          onChange={handleChange}
                        >
                          <option value="" disabled>
                            Contact Advisor
                          </option>
                          <option value="call">Call</option>
                          <option value="message">Message</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mt-[5%] lg:mx-[2%]">
                    {villaDetails.youtubeLink && (
                      <iframe
                        width="100%"
                        height="195vh"
                        src={`https://www.youtube.com/embed/${extractVideoId(
                          villaDetails.youtubeLink
                        )}`}
                        title="YouTube video player"
                        frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                        className="rounded-lg"
                      ></iframe>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Properties Slider starts from here */}
            <div className="mt-[5%]">
              <p
                className="ml-[3%] lg:ml-[1.5%] text-xl md:text-xl 2xl:text-3xl font-semibold"
                style={{ letterSpacing: "3px" }}
              >
                Browse more Properties
              </p>

              <Carousel
                responsive={OtherProperties}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={4000}
                transitionDuration={1000}
                keyBoardControl={true}
                // arrows={true}
                customLeftArrow={<CustomLeftArrow2 />}
                customRightArrow={<CustomRightArrow2 />}
                className="z-0"
              >
                {otherPropertiesCards.length > 0 &&
                  otherPropertiesCards.map((otherPropertiesCard, index) => (
                    <a
                      key={index}
                      className="flex flex-col bg-white shadow-md rounded-lg m-[5%] z-0"
                      href={
                        otherPropertiesCard.property_type === "Villa"
                          ? "/book-villa"
                          : "/apartments"
                      }
                      target="_blank"
                      rel="noreferrer"
                    >
                      <div className="">
                        <img
                          src={otherPropertiesCard.villaImg}
                          alt={otherPropertiesCard.villaName || "Property-Img"}
                          className="w-full h-auto object-cover rounded-t-lg"
                        />
                      </div>
                      <div className="p-[2%]">
                        <p className="">{otherPropertiesCard.villaName}</p>
                        <p className="my-[2%] text-gray-500 text-[12px] md:text-sm 2xl:text-lg leading-4">
                          {/* Starting From:{" "} */}
                          {new Intl.NumberFormat("en-IN").format(
                            otherPropertiesCard.price
                          )}
                          /- per night
                        </p>
                      </div>
                    </a>
                  ))}
              </Carousel>
            </div>
            {/* Properties Slider ends here */}
          </div>
        </div>
        <br />
      </div>
      <ShortFooter />
    </div>
  );
};

export default VillaDetails;

// import React, { useCallback, useEffect, useRef, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "../Home/Home.css";
// import Header from "../Header/Header";
// import ShortFooter from "../ShortFooter/ShortFooter";
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { FiShare2 } from "react-icons/fi";
// import { FaRegBuilding } from "react-icons/fa";
// import {
//   VillaImages,
//   villaAmenities,
//   API_URL,
//   nearbyServices,
//   SafetyAndHygiene,
//   // PropertyStarRating,
//   PropertyReviews,
//   PropertyBrochures,
// } from "../../Config";
// import { IoIosArrowDroprightCircle } from "react-icons/io";
// import { IoIosArrowDropleftCircle } from "react-icons/io";
// import { IoCloseCircle } from "react-icons/io5";
// import { FaUserCircle } from "react-icons/fa";
// import { LuDownload } from "react-icons/lu";
// import { DateRange } from "react-date-range";
// import format from "date-fns/format";
// import "react-date-range/dist/styles.css";
// import "react-date-range/dist/theme/default.css";
// import axios from "axios";
// import moment from "moment";

// const FullScreenViewer = ({
//   photos,
//   selectedPhotoIndex,
//   onClose,
//   onNext,
//   onPrev,
// }) => {
//   useEffect(() => {
//     const handleKeyDown = (event) => {
//       if (event.key === "ArrowLeft") {
//         onPrev();
//       } else if (event.key === "ArrowRight") {
//         onNext();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [onPrev, onNext, onClose]);

//   return (
//     <div className="fixed inset-0 z-10 flex items-center justify-center">
//       <div
//         className="fixed inset-0 bg-black opacity-75"
//         onClick={onClose}
//       ></div>
//       <div className="relative flex h-[85%] w-[75%] lg:mt-[5%] z-20 rounded-xl">
//         <div className="w-full h-full max-w-full max-h-full">
//           <button
//             className="absolute top-4 right-4 text-white text-xl"
//             onClick={onClose}
//             name="close_btn"
//           >
//             <IoCloseCircle />
//           </button>
//           <img
//             src={photos[selectedPhotoIndex].src}
//             alt={`Full-Screen ${selectedPhotoIndex}`}
//             className="w-full h-full rounded-2xl"
//           />
//           {photos.length > 1 && (
//             <>
//               <button
//                 className="absolute top-1/2 left-4 transform -translate-y-1/2 text-white text-xl"
//                 onClick={onPrev}
//                 name="previous_btn"
//               >
//                 <IoIosArrowDropleftCircle />
//               </button>
//               <button
//                 className="absolute top-1/2 right-4 transform -translate-y-1/2 text-white text-xl"
//                 onClick={onNext}
//                 name="next_btn"
//               >
//                 <IoIosArrowDroprightCircle />
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// const VillaDetails = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const navigate = useNavigate();

//   const handleShowMap = () => {
//     window.open(`${villaDetails.mapLink}`);
//   };

//   const location = useLocation();
//   const check_in = new Date(location.state?.check_in || "");
//   const check_out = new Date(location.state?.check_out || "");
//   const villaDetails = location.state?.villaDetails || "";
//   const villaName = villaDetails.villaName;
//   const [facilities, setFacilities] = useState([]);

//   useEffect(() => {
//     fetch(API_URL + `/facilities/${villaName}`)
//       .then((response) => response.json())
//       .then((data) => setFacilities(data))
//       .catch((error) => console.error("Error fetching facilities:", error));
//   }, [villaName]);

//   const [formData, setFormData] = useState({
//     Contact_Advisor: "",
//   });

//   function extractVideoId(url) {
//     const videoIdMatch = url.match(
//       /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|embed)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
//     );
//     return videoIdMatch ? videoIdMatch[1] : null;
//   }

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//     if (name === "Contact_Advisor") {
//       if (value === "call") {
//         handleCallClick();
//       } else if (value === "message") {
//         handleMessageClick();
//       }
//       setFormData({
//         ...formData,
//         Contact_Advisor: "",
//       });
//     }
//   };

//   const handleCallClick = () => {
//     window.location.href = "tel:++918866262368";
//   };

//   const handleMessageClick = () => {
//     const phoneNumber = "+918866262368";
//     const details = `Hello, I am interested in ${villaDetails.villaName}. Please provide more details.`;
//     const message = encodeURIComponent(details);
//     const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
//     window.open(whatsappUrl, "_blank");
//   };

//   const handleCheckout = () => {
//     navigate("/Checkout", {
//       state: {
//         villaDetails: villaDetails,
//         check_in: newDatesSelected
//           ? range[0].startDate.toLocaleDateString() // Pass newly selected check-in date
//           : check_in.toLocaleDateString(), // Pass the old check-in date if no new selection
//         check_out: newDatesSelected
//           ? range[0].endDate.toLocaleDateString() // Pass newly selected check-out date
//           : check_out.toLocaleDateString(), // Pass the old check-out date if no new selection
//         customPrice,
//       },
//     });
//   };

//   const handleShareClick = () => {
//     const message = `Check out this amazing villa: ${villaDetails.villaName} located near ${villaDetails.nearby_beach}.\nClick here:sohamvillas.com/book-villa `;
//     const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
//     window.open(whatsappUrl, "_blank");
//   };

//   const [showAll, setShowAll] = useState(false);

//   const displayedAmenities = showAll
//     ? villaAmenities[villaName]
//     : villaAmenities[villaName].slice(0, 4);

//   const safety =
//     SafetyAndHygiene && SafetyAndHygiene[villaName]
//       ? SafetyAndHygiene[villaName]
//       : VillaImages["VILLA CELEBRATION"];

//   const NearbyServices = {
//     superLargeDesktop: {
//       breakpoint: { max: 4000, min: 3000 },
//       items: 3,
//     },
//     desktop: {
//       breakpoint: { max: 3000, min: 900 },
//       items: 2,
//     },
//     tablet: {
//       breakpoint: { max: 900, min: 464 },
//       items: 1,
//     },
//     mobile: {
//       breakpoint: { max: 464, min: 0 },
//       items: 1,
//     },
//   };

//   const CustomLeftArrow = ({ onClick }) => {
//     return (
//       <button
//         onClick={onClick}
//         className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
//         name="previous_btn"
//       >
//         &#8592;
//       </button>
//     );
//   };

//   const CustomRightArrow = ({ onClick }) => {
//     return (
//       <button
//         onClick={onClick}
//         className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
//         name="next_btn"
//       >
//         &#8594;
//       </button>
//     );
//   };

//   const nearbyServicesCards =
//     nearbyServices && nearbyServices[villaName]
//       ? nearbyServices[villaName]
//       : [];

//   const renderStars = (count) => {
//     return "★".repeat(count);
//   };

//   const [isHandle_photos, setHandle_photos] = useState(false);

//   const openPopup_photo = () => {
//     setHandle_photos(true);
//   };

//   const closePopup_photos = () => {
//     setHandle_photos(false);
//   };

//   const photos =
//     VillaImages && VillaImages[villaName]
//       ? VillaImages[villaName]
//       : VillaImages["VILLA CELEBRATION"];

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 2000,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 4000,
//   };

//   const [lockedIntoView, setLockedIntoView] = useState(false);
//   const ref = useRef(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       if (ref.current) {
//         const scrollY = window.scrollY + window.innerHeight;
//         const targetY = ref.current.getBoundingClientRect().bottom;

//         if (scrollY >= targetY) {
//           setLockedIntoView(true);
//         } else {
//           setLockedIntoView(false);
//         }
//       }
//     };

//     window.addEventListener("scroll", handleScroll);

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

//   const openFullScreenViewer = (index) => {
//     setSelectedPhotoIndex(index);
//   };

//   const closeFullScreenViewer = () => {
//     setSelectedPhotoIndex(null);
//   };

//   const nextPhoto = () => {
//     setSelectedPhotoIndex((prevIndex) => (prevIndex + 1) % photos.length);
//   };

//   const prevPhoto = () => {
//     setSelectedPhotoIndex((prevIndex) =>
//       prevIndex === 0 ? photos.length - 1 : prevIndex - 1
//     );
//   };

//   const [Calendar, setCalendar] = useState(false);

//   const openForm_Calendar = () => {
//     setCalendar(true);
//   };

//   const closeForm_Calendar = () => {
//     setCalendar(false);
//   };

//   const [range, setRange] = useState([
//     {
//       startDate: check_in,
//       endDate: check_out,
//       key: "selection",
//     },
//   ]);

//   const [newDatesSelected, setNewDatesSelected] = useState(false); // Flag to track new date selection

//   const handleDateChange = (item) => {
//     // Adjust the selected dates to the local time zone
//     const startDate = new Date(item.selection.startDate);
//     const endDate = new Date(item.selection.endDate);

//     // Normalize the dates by removing the time portion
//     startDate.setHours(12, 0, 0, 0);
//     endDate.setHours(12, 0, 0, 0);

//     // Update the range with adjusted local dates
//     setRange([
//       {
//         startDate: startDate,
//         endDate: endDate,
//         key: "selection",
//       },
//     ]);

//     setNewDatesSelected(true); // Mark that new dates have been selected
//   };

//   const [setOpen] = useState(false);

//   const refOne = useRef(null);

//   const hideOnEscape = useCallback(
//     (e) => {
//       if (e.key === "Escape") {
//         setOpen(false);
//       }
//     },
//     [setOpen]
//   );

//   const hideOnClickOutside = useCallback(
//     (e) => {
//       if (refOne.current && !refOne.current.contains(e.target)) {
//         setOpen(false);
//       }
//     },
//     [setOpen]
//   );

//   useEffect(() => {
//     document.addEventListener("keydown", hideOnEscape, true);
//     document.addEventListener("click", hideOnClickOutside, true);
//   }, [hideOnClickOutside, hideOnEscape]);

//   const [availability, setAvailability] = useState([]);
//   const [isLoading, setIsLoading] = useState();
//   const checkAvailability = async (startDate, endDate) => {
//     setIsLoading(true);
//     if (!startDate || !endDate) {
//       console.error("Invalid date range");
//       return;
//     }

//     const response = await fetch(
//       API_URL +
//         `/bookingAvailabilityController?startDate=${
//           startDate.toISOString().split("T")[0]
//         }&endDate=${endDate.toISOString().split("T")[0]}`
//     );
//     const data = await response.json();
//     setAvailability(data.availability);
//     setIsLoading(false);
//   };

//   const getVillaAvailability = (villaId) => {
//     const villa = availability.find((avail) => avail.villaId === villaId);
//     return villa ? villa.available : 0;
//   };

//   useEffect(() => {
//     checkAvailability(range[0].startDate, range[0].endDate);
//   }, [range]);

//   const [monthlyAvailability, setMonthlyAvailability] = useState([]);
//   const [loadingStatus, setLoadingStatus] = useState(false);

//   const formatDate = (date) => {
//     const year = date.getFullYear();
//     const month = String(date.getMonth() + 1).padStart(2, "0");
//     const day = String(date.getDate()).padStart(2, "0");
//     return `${year}-${month}-${day}`;
//   };

//   const checkAllUpcomingMonthsAvailability = useCallback(
//     async (startDate, numMonths) => {
//       setLoadingStatus(true);
//       const allAvailabilityData = [];

//       for (let i = 0; i < numMonths; i++) {
//         const currentDate = new Date(startDate);
//         currentDate.setMonth(currentDate.getMonth() + i); // Move to the next month

//         const month = currentDate.getMonth(); // Get the month (0-11)
//         const year = currentDate.getFullYear(); // Get the year

//         // Calculate the number of days in the current month
//         const daysInMonth = new Date(year, month + 1, 0).getDate();

//         // Generate an array of promises for each date's availability request in the month
//         const availabilityPromises = Array.from(
//           { length: daysInMonth },
//           (_, day) => {
//             const date = new Date(year, month, day + 1);
//             const formattedDate = formatDate(date);

//             return fetch(
//               API_URL +
//                 `/bookingAvailabilityController?startDate=${formattedDate}&endDate=${formattedDate}`
//             )
//               .then((response) => response.json())
//               .then((data) => ({
//                 date: formattedDate,
//                 availability: data.availability,
//               }))
//               .catch((error) => {
//                 console.error(
//                   `Failed to fetch availability for ${formattedDate}:`,
//                   error
//                 );
//                 return { date: formattedDate, availability: [] }; // Return empty availability in case of an error
//               });
//           }
//         );

//         // Fetch availability for the current month in parallel
//         const monthAvailabilityData = await Promise.all(availabilityPromises);
//         allAvailabilityData.push(...monthAvailabilityData);
//       }

//       setMonthlyAvailability(allAvailabilityData);
//       setLoadingStatus(false);
//     },
//     []
//   );

//   const findVillaAvailability = (villaId, date) => {
//     const dayAvailability = monthlyAvailability.find(
//       (avail) => avail.date === date
//     );
//     if (!dayAvailability) return 0;
//     const villa = dayAvailability.availability.find(
//       (avail) => avail.villaId === villaId
//     );
//     return villa ? villa.available : 0;
//   };

//   const renderDayContent = (date) => {
//     const formattedDate = formatDate(date);

//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     if (date < today) {
//       return <span>{date.getDate()}</span>;
//     }

//     const isAvailable = findVillaAvailability(villaDetails.id, formattedDate);

//     return (
//       <div style={{ position: "relative" }}>
//         <span>{date.getDate()}</span>
//         <div
//           style={{
//             height: "2px",
//             width: "14px",
//             borderRadius: "5px",
//             background: isAvailable ? "transparent" : "gray",
//             position: "absolute",
//             bottom: 29,
//             left: "50%",
//             transform: "translateX(-50%)",
//             fontWeight: "bold",
//           }}
//         ></div>
//       </div>
//     );
//   };

//   useEffect(() => {
//     const currentDate = new Date(); // Current date
//     const numUpcomingMonths = 4; // Change this value to fetch more months, e.g., 24 for 2 years

//     checkAllUpcomingMonthsAvailability(currentDate, numUpcomingMonths);
//   }, [checkAllUpcomingMonthsAvailability]);

//   const [customPrices, setCustomPrices] = useState({});

//   useEffect(() => {
//     const fetchCustomPrices = async () => {
//       try {
//         const response = await axios.get(`${API_URL}/custom-price`);
//         if (response.status === 200) {
//           const priceMap = {};
//           response.data.forEach((item) => {
//             const formattedDate = moment(item.date).utc().format("YYYY-MM-DD");
//             if (!priceMap[item.id]) {
//               priceMap[item.id] = {};
//             }
//             priceMap[item.id][formattedDate] = item.price;
//           });
//           setCustomPrices(priceMap);
//         } else {
//           console.error("Error fetching custom prices");
//         }
//       } catch (error) {
//         console.error("Error fetching data from custom-price API:", error);
//       }
//     };
//     fetchCustomPrices();
//   }, []);

//   const customPrice = { value: villaDetails.price }; // Initial default price

//   const getApplicablePrice = () => {
//     const startDate = new Date(range[0].startDate);
//     const endDate = new Date(range[0].endDate);
//     const currentDate = new Date(startDate);

//     while (currentDate <= endDate) {
//       const formattedDate = currentDate.toISOString().split("T")[0];
//       if (customPrices[villaDetails.id]?.[formattedDate]) {
//         return customPrices[villaDetails.id][formattedDate]; // Return the applicable price
//       }
//       currentDate.setDate(currentDate.getDate() + 1);
//     }

//     return villaDetails.price; // Return default price if no custom price found
//   };

//   // Update customPrice.value by calling getApplicablePrice
//   customPrice.value = getApplicablePrice();

//   const [villas, setVillas] = useState([]);

//   const fetchRooms = useCallback(async () => {
//     setIsLoading(true);
//     try {
//       const response = await fetch(API_URL + "/roomsController");
//       const data = await response.json();
//       setVillas(data);
//       setIsLoading(false);
//     } catch (error) {
//       console.error("Error fetching rooms:", error);
//       setIsLoading(false);
//     }
//     setIsLoading(false);
//   }, []);

//   useEffect(() => {
//     fetchRooms();
//   }, [fetchRooms]);

//   const CustomLeftArrow2 = ({ onClick }) => {
//     return (
//       <button
//         onClick={onClick}
//         className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
//         name="previous_btn"
//       >
//         &#8592;
//       </button>
//     );
//   };

//   const CustomRightArrow2 = ({ onClick }) => {
//     return (
//       <button
//         onClick={onClick}
//         className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-30 text-white rounded-full px-3 py-1 z-0"
//         name="next_btn"
//       >
//         &#8594;
//       </button>
//     );
//   };

//   const OtherProperties = {
//     superLargeDesktop: {
//       breakpoint: { max: 4000, min: 3000 },
//       items: 5,
//     },
//     desktop: {
//       breakpoint: { max: 3000, min: 900 },
//       items: 4,
//     },
//     tablet: {
//       breakpoint: { max: 900, min: 464 },
//       items: 3,
//     },
//     mobile: {
//       breakpoint: { max: 464, min: 0 },
//       items: 2,
//     },
//   };
//   const otherPropertiesCards = villas && villas.length > 0 ? villas : [];

//   const reviews = PropertyReviews[villaName];

//   const [numToShow, setNumToShow] = useState(4);
//   const [showAllReviews, setShowAllReviews] = useState(false);

//   const showMoreReviews = () => {
//     setNumToShow(reviews.length);
//     setShowAllReviews(true);
//   };

//   const showLessReviews = () => {
//     setNumToShow(4);
//     setShowAllReviews(false);
//   };

//   const hasReviews = reviews.length > 0;

//   const [readMore_houseRules, setReadMore_houseRules] = useState(false);

//   const houseRules = [
//     "Check-in is available from 1:00 pm to 2:00 pm on the day of arrival, while check-out is at 10:00 am on the day of departure. Requests for early check-in or late check-out will be accommodated based on availability and require management approval.",
//     "Guests must settle the full payment for their stay at check-in, either in cash or via bank transfer.",
//     "A security deposit of INR 20,000 is required at the time of booking. This amount will be refunded within 7 business days following check-out.",
//     "All guests are required to present valid national photographic identification (such as a Passport, OCI Card, Voter ID, or Driving License) along with a contact number during check-in. Copies of these documents will be made.",
//     "Guests are responsible for their personal belongings and valuables. Please ensure they are stored securely, as SOHAM VILLAS and its staff cannot be held liable for any loss or theft during your stay.",
//     "As per Goa Police guidelines, loud music is not permitted outdoors after 10:00 pm and indoors after 11:00 pm.",
//     "Smoking is strictly prohibited inside the villa. Guests may smoke in designated outdoor areas, including the balcony, terrace, garden, or poolside. Please use ashtrays and dispose of cigarette butts responsibly.",
//     "Engaging in any commercial activities, such as business or manufacturing, on the property is not allowed. The villa is intended solely for residential use. ",
//     "Any damage to the property, including gardens, furnishings, or equipment, will be charged to the guest. All waste must be disposed of in the designated bins.",
//     "Children must be supervised at all times, especially near the swimming pool. Guests under the influence of alcohol are not permitted to enter the pool. Soham Villas will not be responsible for any injuries or accidents. ",
//     "Visitors who are not registered guests of Soham Villas are not permitted to stay overnight. ",
//     "No animals of any kind are allowed on the property.",
//     "The use, possession, or sale of narcotics is strictly forbidden under Goa's anti-narcotics laws. Any breach of this policy will result in immediate eviction from the property and potential legal action. ",
//     "Our staff will not accept rude or inappropriate behaviour from guests. Please refrain from disrupting the daily housekeeping or routines of our team members.",
//     "Guests will receive one key upon check-in, which must be returned at check-out. Any loss or damage to the key will result in a charge of INR 4,500. Personal locks are not allowed on the property.",
//     "Fires are not allowed anywhere on the villa premises. Drying or airing clothing in visible outdoor areas is prohibited.",
//     "Hazardous items such as gas cylinders, firearms, or flammable fuels are not permitted on the property.",
//     "Stag bookings are not allowed at Soham Villas.",
//     "For any additional items or requests, our staff is here to assist you.",
//   ];

//   const visibleHouseRules = readMore_houseRules
//     ? houseRules
//     : houseRules.slice(0, 2);

//   const [readMore_cancellationPolicy, setReadMore_cancellationPolicy] =
//     useState(false);

//   const cancellationPolicy = [
//     "100% refund on the total booking amount will be given if the booking is cancelled 45 days before the check in date.",
//     "75% refund on the total booking amount will be given if the booking is cancelled 30-44 days before the check in date.",
//     "50% refund on the total booking amount will be given if booking is cancelled 29-15 days before the check in date.",
//     "No refund will be given if booking is cancelled less than 15 days before the check in date.",
//   ];

//   const visibleCancellationPolicy = readMore_cancellationPolicy
//     ? cancellationPolicy
//     : cancellationPolicy.slice(0, 2);

//   const brochure = PropertyBrochures[villaName]?.[0] || "";

//   return (
//     <div>
//       <Header />
//       <br />
//       {isLoading ? (
//         <div className="fixed top-0 pt-5 left-0 w-full h-full flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
//           <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
//         </div>
//       ) : null}
//       <div className="bg-[#FAFAFA] pt-[12%] lg:pt-[5.5em] 2xl:pt-[6%]">
//         <div className="text-[14px] md:text-xl lg:text-[16px] 2xl:text-2xl leading-6 md:leading-8 lg:leading-7 2xl:leading-10">
//           {/* Images grid for small screen starts from here */}
//           <div className="mx-[8%] mb-[5%] lg:hidden">
//             <Slider {...settings}>
//               {photos.map((photo, index) => (
//                 <div key={index} className="">
//                   <img
//                     src={photo.src}
//                     alt={`Img ${index + 1}`}
//                     className={`rounded-xl`}
//                     onClick={openPopup_photo}
//                   />
//                 </div>
//               ))}
//             </Slider>

//             {isHandle_photos && (
//               <>
//                 <div
//                   className="overlay_Photos"
//                   onClick={closePopup_photos}
//                 ></div>
//                 <div className="popup_form_Photos">
//                   <span className="close_Photos" onClick={closePopup_photos}>
//                     &times;
//                   </span>

//                   <div className="my-[2%] mx-[8%] lg:mx-[3%]">
//                     <Slider {...settings}>
//                       {photos.slice(4).map((photo, index) => (
//                         <div key={index} className="">
//                           <img
//                             src={photo.src}
//                             alt={`Img ${index + 1}`}
//                             className={`rounded-xl`}
//                           />
//                         </div>
//                       ))}
//                     </Slider>
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//           {/* Images grid for small screen ends here */}

//           {/* Images grid for large screen starts from here */}
//           <div className="mx-[3%] hidden lg:block">
//             <div className="grid grid-cols-1 lg:grid-cols-2">
//               <div className="m-[2%]">
//                 <img
//                   src={photos[0].src}
//                   alt="Img"
//                   className="skeleton2 rounded-xl cursor-pointer"
//                   onClick={() => openFullScreenViewer(0)}
//                 />
//               </div>

//               <div className="grid grid-cols-2 m-[2%]">
//                 {photos.slice(1, 4).map((photo, index) => (
//                   <div key={index} className="m-[2%]">
//                     <img
//                       src={photo.src}
//                       alt={`Img ${index + 2}`}
//                       className="skeleton2 rounded-xl cursor-pointer"
//                       onClick={() => openFullScreenViewer(index + 1)}
//                     />
//                   </div>
//                 ))}

//                 {selectedPhotoIndex !== null && (
//                   <FullScreenViewer
//                     photos={photos}
//                     selectedPhotoIndex={selectedPhotoIndex}
//                     onClose={closeFullScreenViewer}
//                     onNext={nextPhoto}
//                     onPrev={prevPhoto}
//                   />
//                 )}

//                 <div className="relative m-[2%]">
//                   <img
//                     src={photos[4].src}
//                     alt="Img"
//                     className="w-full h-auto rounded-xl"
//                   />
//                   <div className="absolute inset-0 bg-black opacity-40 rounded-xl"></div>
//                   {photos.slice(1, 4).map((photo, index) => (
//                     <button
//                       className="absolute inset-0 flex items-center justify-center"
//                       onClick={() => openFullScreenViewer(index + 1)}
//                       name="fullScreen_btn"
//                     >
//                       <div className="grid grid-cols-2 items-center text-white">
//                         <p className="text-xl md:text-2xl 2xl:text-3xl font-semibold">
//                           +
//                         </p>
//                         <p className="font-medium text-start">
//                           <span className="text-[12px] md:text-sm 2xl:text-lg leading-4">
//                             More
//                           </span>
//                           <br />
//                           <span className="leading-4">Photos</span>
//                         </p>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//           {/* Images grid for large screen ends here */}

//           <div className="mx-[8%] mt-[3%]">
//             <div className="grid grid-cols-1 lg:grid-cols-2 ">
//               <div className="mx-[2%] lg:w-[130%]">
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <p className="w-[80%] md:w-auto text-xl md:text-2xl 2xl:text-4xl font-semibold">
//                       {villaDetails.villaName}
//                     </p>

//                     <button
//                       className="text-[#333333] hover:underline text-[14px] md:text-xl lg:text-[16px] 2xl:text-2xl leading-6 md:leading-8 lg:leading-7 2xl:leading-10"
//                       onClick={handleShowMap}
//                       name="showMap_btn"
//                     >
//                       View on Map
//                     </button>

//                     {/* <p className="text-[12px] md:text-sm 2xl:text-lg leading-4">
//                       {villaDetails.nearby_beach}
//                     </p> */}
//                   </div>

//                   <div>
//                     <div className="flex items-center -ml-[30%] lg:-ml-[20%]">
//                       <a
//                         href={brochure}
//                         download
//                         className={`${
//                           brochure
//                             ? "flex gap-2 text-lg md:text-xl 2xl:text-3xl hover:text-[#877d6f]"
//                             : "hidden"
//                         }`}
//                       >
//                         <LuDownload />
//                         <span className="hidden lg:block text-sm">
//                           Brochure
//                         </span>
//                       </a>

//                       <hr
//                         className={`${
//                           brochure ? "bg-gray-300 h-5 w-[1px] mx-2" : "hidden"
//                         }`}
//                       />

//                       <button
//                         className="text-lg md:text-xl 2xl:text-3xl hover:scale-110 rounded-full focus:outline-none focus:ring-2 focus:ring-[#877D6F] focus:ring-opacity-50 active:outline-none active:ring-2 active:ring-[#877D6F] active:ring-opacity-50 p-[3%]"
//                         onClick={handleShareClick}
//                         name="share_btn"
//                       >
//                         <FiShare2 />
//                       </button>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 lg:grid-cols-4 my-[5%]">
//                   {facilities.length > 0 &&
//                     facilities.map((facility, index) => (
//                       <div
//                         key={index}
//                         className="flex flex-col items-center bg-[#EFF0F2] m-[5%] py-[10%] rounded-lg"
//                       >
//                         <img
//                           src={
//                             facility.imgSrc &&
//                             URL.createObjectURL(
//                               new Blob([new Uint8Array(facility.imgSrc.data)])
//                             )
//                           }
//                           alt={facility.alt}
//                           className="h-8 w-8"
//                         />
//                         <p className="text-center mx-[2%] lg:mt-[12%] text-[12px] md:text-sm 2xl:text-lg">
//                           {facility.text}
//                         </p>
//                       </div>
//                     ))}
//                 </div>

//                 <div>
//                   <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
//                     Villa Description
//                   </p>
//                   <p className="text-[12px] md:text-sm lg:text-[16px] 2xl:text-lg leading-6 md:leading-7 2xl:leading-8 font-light my-[2%]">
//                     {villaDetails.villaContent}
//                   </p>
//                 </div>

//                 <div className="my-[5%]">
//                   <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
//                     Offered Amenities
//                   </p>

//                   <div className="grid grid-cols-1 lg:grid-cols-2">
//                     {displayedAmenities.length > 0 &&
//                       displayedAmenities.map((amenity, index) => (
//                         <div
//                           key={index}
//                           className="flex items-center my-[1%] lg:my-[2%]"
//                         >
//                           {amenity.icon}&nbsp;{amenity.text}
//                         </div>
//                       ))}
//                   </div>
//                   <button
//                     onClick={() => setShowAll(!showAll)}
//                     className="flex items-center mt-[2%] border-[1px] border-[#333333] rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
//                     name="show_btn"
//                   >
//                     {showAll ? "Show Less Amenities" : "Show All Amenities"}
//                   </button>
//                 </div>

//                 <div>
//                   <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
//                     Safety and Hygiene
//                   </p>
//                   <div className="grid grid-cols-1 lg:grid-cols-2 mt-[2%]">
//                     {safety.map((safety, index) => (
//                       <div key={index} className="flex items-center my-[2%]">
//                         <img src={safety.src} alt="Img" className="h-5 w-4" />
//                         &nbsp;{safety.text}
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 <a
//                   href={`${villaDetails.mapLink}`}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   <img
//                     src={
//                       villaDetails.villaGmap &&
//                       URL.createObjectURL(
//                         new Blob([new Uint8Array(villaDetails.villaGmap.data)])
//                       )
//                     }
//                     alt="Img"
//                     className="my-[5%]"
//                   />
//                 </a>

//                 <div>
//                   <p className="text-xl md:text-xl 2xl:text-3xl font-semibold">
//                     Nearby Attractions
//                   </p>

//                   <Carousel
//                     responsive={NearbyServices}
//                     infinite={true}
//                     autoPlay={true}
//                     autoPlaySpeed={4000}
//                     transitionDuration={1000}
//                     keyBoardControl={true}
//                     // arrows={true}
//                     customLeftArrow={<CustomLeftArrow />}
//                     customRightArrow={<CustomRightArrow />}
//                   >
//                     {nearbyServicesCards.map((nearbyServicesCard, index) => (
//                       <a
//                         key={index}
//                         href={nearbyServicesCard.link}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="bg-white shadow-md rounded-lg m-[5%] p-[3%] px-[8%] block"
//                       >
//                         <div className="my-auto">
//                           <p className="font-semibold">
//                             {nearbyServicesCard.name}
//                           </p>
//                           <p>{renderStars(nearbyServicesCard.rating)}</p>
//                         </div>
//                       </a>
//                     ))}
//                   </Carousel>

//                   <button
//                     className="flex items-center mt-[2%] border-[1px] border-[#333333] bg-[#333333] text-white hover:bg-transparent hover:text-[#333333] rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
//                     onClick={handleShowMap}
//                     name="showMap_btn"
//                   >
//                     Show On Map
//                   </button>
//                 </div>

//                 <div>
//                   {hasReviews && (
//                     <>
//                       <div className="my-[5%]">
//                         <p className="flex items-center text-xl md:text-xl 2xl:text-3xl font-semibold">
//                           Reviews &#9733; 5.0
//                         </p>

//                         <div className="mt-[3%]">
//                           <div className="flex items-center my-[1%]">
//                             Amenities
//                             <div className="bg-black rounded h-[3px] w-[50px] ml-[100px] md:ml-[120px] lg:ml-[111px] 2xl:ml-[175px] mr-[10px]"></div>
//                             5.0
//                           </div>

//                           <div className="flex items-center my-[1%]">
//                             Hygiene
//                             <div className="bg-black rounded h-[3px] w-[50px] ml-[113px] md:ml-[139px] lg:ml-[127px] 2xl:ml-[195px] mr-[10px]"></div>
//                             5.0
//                           </div>

//                           <div className="flex items-center my-[1%]">
//                             Communication
//                             <div className="bg-black rounded h-[3px] w-[50px] ml-[57px] md:ml-[59px] lg:ml-[62px] 2xl:ml-[99px] mr-[10px]"></div>
//                             5.0
//                           </div>

//                           <div className="flex items-center my-[1%]">
//                             Location&nbsp;of&nbsp;Property
//                             <div className="bg-black rounded h-[3px] w-[50px] ml-[30px] md:ml-[20px] lg:ml-[30px] 2xl:ml-[50px] mr-[10px]"></div>
//                             5.0
//                           </div>

//                           <div className="flex items-center my-[1%]">
//                             Value&nbsp;for&nbsp;Money
//                             <div className="bg-black rounded h-[3px] w-[50px] ml-[59px] md:ml-[62px] lg:ml-[63px] 2xl:ml-[101px] mr-[10px]"></div>
//                             5.0
//                           </div>
//                         </div>
//                       </div>

//                       <div>
//                         <div className="grid grid-cols-1">
//                           {reviews.slice(0, numToShow).map((review, index) => (
//                             <div key={index} className="m-[2%] mx-0">
//                               <div className="flex items-start">
//                                 <div className="text-2xl md:text-3xl">
//                                   <FaUserCircle />
//                                 </div>
//                                 <p className="mx-[3%] lg:mx-[2%] leading-4 2xl:leading-6">
//                                   <span className="font-semibold">
//                                     {review.name}
//                                   </span>{" "}
//                                   <br />
//                                   <span className="text-[12px] md:text-sm 2xl:text-lg leading-4">
//                                     {review.date}
//                                   </span>
//                                 </p>
//                               </div>
//                               <p className="text-[12px] md:text-sm 2xl:text-lg leading-4 font-light mt-[2%] lg:mt-[1%]">
//                                 {review.content}
//                               </p>
//                             </div>
//                           ))}
//                         </div>
//                         {reviews.length > 4 && !showAllReviews && (
//                           <button
//                             onClick={showMoreReviews}
//                             className="flex items-center mt-[2%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
//                           >
//                             Show All {reviews.length} Reviews
//                           </button>
//                         )}
//                         {reviews.length > 4 && showAllReviews && (
//                           <button
//                             onClick={showLessReviews}
//                             className="flex items-center mt-[2%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
//                           >
//                             Show Less Reviews
//                           </button>
//                         )}
//                       </div>
//                     </>
//                   )}
//                 </div>

//                 <div className="my-[5%]">
//                   <p className="text-xl md:text-xl 2xl:text-3xl font-semibold mb-[1%] lg:mb-0">
//                     House Rules
//                   </p>

//                   <div className="text-[12px] md:text-sm 2xl:text-lg leading-4">
//                     {visibleHouseRules.map((rule, index) => (
//                       <div key={index} className="my-[2%]">
//                         ∙ {rule}
//                       </div>
//                     ))}
//                   </div>

//                   <button
//                     className="flex items-center mt-[3%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
//                     name="readMore_btn"
//                     onClick={() => setReadMore_houseRules(!readMore_houseRules)}
//                   >
//                     {readMore_houseRules ? "Read Less" : "Read More"}
//                   </button>
//                 </div>

//                 <div className="my-[5%]">
//                   <p className="text-xl md:text-xl 2xl:text-3xl font-semibold mb-[1%] lg:mb-0">
//                     Cancellation Policy
//                   </p>

//                   <div className="text-[12px] md:text-sm 2xl:text-lg leading-4">
//                     {visibleCancellationPolicy.map((rule, index) => (
//                       <div key={index} className="my-[2%]">
//                         ∙ {rule}
//                       </div>
//                     ))}
//                   </div>

//                   <button
//                     className="flex items-center mt-[3%] border-[1px] border-[#333333] hover:bg-[#333333] hover:text-white rounded-full px-[4%] py-[0.3%] lg:text-[14px] 2xl:text-2xl"
//                     name="readMore_btn"
//                     onClick={() =>
//                       setReadMore_cancellationPolicy(
//                         !readMore_cancellationPolicy
//                       )
//                     }
//                   >
//                     {readMore_cancellationPolicy ? "Read Less" : "Read More"}
//                   </button>
//                 </div>
//               </div>

//               <div className="mt-[5%] lg:mt-0 lg:ml-[40%]">
//                 <div
//                   ref={ref}
//                   className={`${
//                     lockedIntoView ? "sticky top-24 2xl:top-28" : ""
//                   }`}
//                 >
//                   <div className="bg-white shadow-custom lg:mx-[2%] p-[3%] rounded-lg">
//                     <div className="flex items-center justify-center text-center px-[1%] lg:px-[3%] border rounded mb-[4%]">
//                       <button
//                         className="text-center 2xl:text-lg leading-6"
//                         onClick={openForm_Calendar}
//                         name="checkIn_checkOut_btn"
//                       >
//                         <label className="text-sm 2xl:text-lg text-[#877D6F]">
//                           CHECK - IN & CHECK - OUT
//                         </label>
//                         <br />
//                         {`${range[0].startDate.toLocaleDateString(
//                           "en-GB"
//                         )} - ${range[0].endDate.toLocaleDateString("en-GB")}  `}
//                       </button>

//                       {Calendar && (
//                         <>
//                           <div
//                             className="overlay_calendar"
//                             onClick={closeForm_Calendar}
//                           ></div>
//                           <div className="popupForm_calendar">
//                             <span
//                               className="close_calendar"
//                               onClick={closeForm_Calendar}
//                             >
//                               &times;
//                             </span>
//                             <p className="text-left">
//                               <b>CALENDAR</b>
//                             </p>
//                             <br />
//                             <div>
//                               <div className="calendarWrap bg-transparent outline-none rounded border">
//                                 <input
//                                   value={`${format(
//                                     range[0].startDate,
//                                     "dd/MM/yyyy"
//                                   )} - ${format(
//                                     range[0].endDate,
//                                     "dd/MM/yyyy"
//                                   )}`}
//                                   readOnly
//                                   className="inputBox bg-transparent w-[100%] text-center outline-none h-8 lg:h-9 2xl:h-12"
//                                   onClick={() => setOpen((open) => !open)}
//                                 />

//                                 <div className="calendar_bg shadow-custom -ml-0">
//                                   {loadingStatus ? (
//                                     <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
//                                       <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white"></div>
//                                     </div>
//                                   ) : null}
//                                   <DateRange
//                                     ranges={range}
//                                     onChange={handleDateChange}
//                                     showDateDisplay={true}
//                                     moveRangeOnFirstSelection={false}
//                                     dayContentRenderer={renderDayContent}
//                                     rangeColors={["#bab5ad"]}
//                                     minDate={new Date()}
//                                   />
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </>
//                       )}
//                     </div>
//                     <p className="text-lg md:text-xl 2xl:text-3xl font-semibold">
//                       <span className="text-[10px] md:text-sm 2xl:text-lg text-gray-900 font-thin lg:-mb-[3%]">
//                         Starting from
//                       </span>
//                       <br />
//                       {new Intl.NumberFormat("en-IN").format(
//                         getApplicablePrice()
//                       )}
//                       /- PER NIGHT
//                     </p>
//                     <p className="text-gray-800 text-[12px] md:text-sm 2xl:text-lg leading-4">
//                       (*Exclusive of taxes)
//                     </p>

//                     <hr className="my-[3%] lg:my-[2%]" />

//                     <p className="text-gray-800 text-[12px] md:text-sm 2xl:text-lg leading-4">
//                       Taxes: 18%
//                     </p>

//                     {getVillaAvailability(villaDetails.id) > 0 ? (
//                       <button
//                         className="flex items-center my-[4%] w-full justify-center border-[1px] border-[#333333] bg-[#333333] text-white hover:bg-transparent hover:text-[#333333] rounded-full px-[4%] py-[0.5%] lg:text-[14px] 2xl:text-2xl"
//                         onClick={handleCheckout}
//                         name="reserveNoew_btn"
//                       >
//                         Reserve Now
//                       </button>
//                     ) : (
//                       <button
//                         className="bg-[#656970] my-[4%] w-full justify-center text-white rounded-full mt-[2%] px-[6%] py-[1.2%] text-[12px] md:text-sm 2xl:text-lg leading-4 cursor-default"
//                         name="soldOut_btn"
//                       >
//                         SOLD OUT
//                       </button>
//                     )}

//                     <hr className="my-[3%] lg:my-[2%]" />

//                     <div className="flex justify-between">
//                       <button
//                         className="flex items-center text-[12px] md:text-sm 2xl:text-lg leading-4"
//                         onClick={() => navigate("/contact-us")}
//                         name="propertyInquiry_btn"
//                       >
//                         <FaRegBuilding />
//                         &nbsp;Property Inquiry
//                       </button>
//                       <select
//                         className="select_style bg-white outline-none text-right text-sm 2xl:text-lg leading-4 cursor-pointer"
//                         name="Contact_Advisor"
//                         value={formData.Contact_Advisor}
//                         onChange={handleChange}
//                       >
//                         <option value="" disabled>
//                           Contact Advisor
//                         </option>
//                         <option value="call">Call</option>
//                         <option value="message">Message</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div className="mt-[5%] lg:mx-[2%]">
//                     {villaDetails.youtubeLink && (
//                       <iframe
//                         width="100%"
//                         height="195vh"
//                         src={`https://www.youtube.com/embed/${extractVideoId(
//                           villaDetails.youtubeLink
//                         )}`}
//                         title="YouTube video player"
//                         frameborder="0"
//                         allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
//                         referrerPolicy="strict-origin-when-cross-origin"
//                         allowFullScreen
//                         className="rounded-lg"
//                       ></iframe>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Properties Slider starts from here */}
//             <div className="mt-[5%]">
//               <p
//                 className="ml-[3%] lg:ml-[1.5%] text-xl md:text-xl 2xl:text-3xl font-semibold"
//                 style={{ letterSpacing: "3px" }}
//               >
//                 Browse more Properties
//               </p>

//               <Carousel
//                 responsive={OtherProperties}
//                 infinite={true}
//                 autoPlay={true}
//                 autoPlaySpeed={4000}
//                 transitionDuration={1000}
//                 keyBoardControl={true}
//                 // arrows={true}
//                 customLeftArrow={<CustomLeftArrow2 />}
//                 customRightArrow={<CustomRightArrow2 />}
//                 className="z-0"
//               >
//                 {otherPropertiesCards.length > 0 &&
//                   otherPropertiesCards.map((otherPropertiesCard, index) => (
//                     <a
//                       key={index}
//                       className="flex flex-col bg-white shadow-md rounded-lg m-[5%] z-0"
//                       href={
//                         otherPropertiesCard.property_type === "Villa"
//                           ? "/book-villa"
//                           : "/apartments"
//                       }
//                       target="_blank"
//                       rel="noreferrer"
//                     >
//                       <div className="">
//                         <img
//                           src={
//                             otherPropertiesCard.villaImg &&
//                             URL.createObjectURL(
//                               new Blob([
//                                 new Uint8Array(
//                                   otherPropertiesCard.villaImg.data
//                                 ),
//                               ])
//                             )
//                           }
//                           alt="Img"
//                         />
//                       </div>
//                       <div className="p-[2%]">
//                         <p className="">{otherPropertiesCard.villaName}</p>
//                         <p className="my-[2%] text-gray-500 text-[12px] md:text-sm 2xl:text-lg leading-4">
//                           Starting From:{" "}
//                           {new Intl.NumberFormat("en-IN").format(
//                             otherPropertiesCard.price
//                           )}
//                         </p>
//                       </div>
//                     </a>
//                   ))}
//               </Carousel>
//             </div>
//             {/* Properties Slider ends here */}
//           </div>
//         </div>
//         <br />
//       </div>
//       <ShortFooter />
//     </div>
//   );
// };

// export default VillaDetails;
