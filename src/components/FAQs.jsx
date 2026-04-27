import React, { useState } from "react";
import "../Home/Home.css";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

const FAQs = () => {
  const [form, setForm] = useState({
    fullName: "",
    phoneCode: "",
    phoneNumber: "",
    topic: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNumber") {
      const phoneNumber = value.replace(/\D/g, "");
      if (phoneNumber.length <= 10) {
        setForm({ ...form, phoneNumber });
      }
    } else if (name === "phoneCode") {
      const phoneCodeWithoutPlus = value.replace("+", "");

      if (/^\d{0,2}$/.test(phoneCodeWithoutPlus)) {
        setForm({ ...form, phoneCode: `+${phoneCodeWithoutPlus}` });
      }
    } else if (name === "fullName") {
      const fullName = value.replace(/\d/g, "");
      setForm({ ...form, fullName });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = () => {
    if (
      !form.fullName ||
      !form.phoneCode ||
      !form.phoneNumber ||
      !form.topic ||
      !form.message
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const formData = new FormData();
    formData.append("fullName", form.fullName);
    formData.append("phoneCode", form.phoneCode);
    formData.append("phoneNumber", form.phoneNumber);
    formData.append("topic", form.topic);
    formData.append("message", form.message);

    const whatsappNumber = `+918866441458`;
    const whatsappMessage = `
            Full Name: ${form.fullName}
            Phone Number: ${form.phoneCode} ${form.phoneNumber}
            Topic: ${form.topic}
            Message: ${form.message}
        `;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const ContactUs = [
    {
      image:
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/cb5d792c-cf1b-414d-6a36-3c4bc7e83000/public", //house.webp
      heading: "VILLA INQUIRIES",
      text1: "Contact us at: ",
      text2: "+918866262368",
    },
    {
      image:
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/1f908f83-bf98-4e66-8e30-8e85b7b48900/public", //hands.webp
      heading: "PARTNER UP WITH SOHAM",
      text1: "Contact us at: ",
      text2: "+917767047535",
    },
    {
      image:
        "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/1eff24c3-6e7f-4cd1-0d2f-b5fc033a6c00/public", //building.webp
      heading: "CORPORATE INQUIRIES",
      text1: "Contact us at: ",
      text2: "+919510598157",
    },
  ];

  const FAQs = [
    "CAN I CHANGE MY RESERVATION?",
    "WHAT IS THE CANCELLATION POLICY?",
    "CAN I BRING A PET?",
    "WHAT TIME IS THE CHECK-IN/CHECK-OUT?",
    "CAN YOU ARRANGE FOR A RENTAL CAR?",
  ];
  const descriptions = [
    "Some reservations and bookings made through specific channels are unchangeable. Please contact your Villa Advisor for more information.",
    "Cancellation made before one month prior to the booked date won’t be charged. Any advance paid will be refunded in full. Cancellation less than one month before the booked date will be charged 100% of the advance amount paid.",
    "Currently we are not able to accommodate pets in our villas. We are working on a solution so that pets can be welcomed.",
    "Check-in time is between 2.00 PM to 11.00 PM and Check-out time is 10.00 AM. If you would like to check-in late at night after 11.00 PM please let the Villa Advisor know sufficiantly in advance.",
    "Yes you can, you can reach out to our personal villa advisor who will guide you appropriately.",
  ];

  const [visibleDescriptions, setVisibleDescriptions] = useState([
    false,
    false,
    false,
  ]);

  const toggleDescription = (index) => {
    setVisibleDescriptions((prevState) => {
      const newVisibility = [...prevState];
      newVisibility[index] = !newVisibility[index];
      return newVisibility;
    });
  };

  return (
    <div>
      <Header />
      <br />
      <div className="bg-[#FAFAFA] pt-[12%] lg:pt-[5%] 2xl:pt-[6%]">
        <div className="text-[14px] md:text-xl lg:text-[16px] 2xl:text-2xl leading-6 md:leading-8 lg:leading-7 2xl:leading-10">
          {/* Hero section starts from here */}
          <div className="mx-[3%]">
            <div className="mx-[1%] mb-[1%]">
              <h2
                className="page_heading text-[12px] md:text-sm 2xl:text-lg leading-4"
                style={{ letterSpacing: "2px" }}
              >
                FAQs
              </h2>

              <h1 className="mt-3 lg:w-[60%] text-[16px] md:text-xl lg:text-[24px] 2xl:text-3xl lg:leading-9">
                <span className="text-[#636363]"> We make the </span>
                world of luxury, meet the comfort of home, with our crafted
                collection of
                <span className="text-[#636363]"> villas and apartments.</span>
              </h1>
            </div>

            <p
              className="title text-[#877D6F] my-[8%] lg:my-[4%] text-center text-xl md:text-3xl 2xl:text-4xl"
              style={{ letterSpacing: "2px" }}
            >
              ALL FREQUENTLY ASKED QUESTIONS
            </p>

            <div className="mx-[4%] md:mx-[15%] lg:mx-[10%]">
              {FAQs.map((FAQ, index) => (
                <div
                  key={index}
                  className="flex flex-col items-start my-[5%] lg:my-[3%] px-[5%] py-[0.5%] border rounded-2xl lg:rounded-full"
                >
                  <div className="flex items-center justify-between w-full">
                    <p
                      className="title text-lg md:text-2xl 2xl:text-3xl"
                      style={{ letterSpacing: "3px" }}
                    >
                      {`0${index + 1}    ${FAQ}`}
                    </p>
                    <button
                      onClick={() => toggleDescription(index)}
                      className={`name='viewDetails_btn' ${
                        visibleDescriptions[index]
                          ? "underline"
                          : "hover:underline"
                      }`}
                      style={{
                        textUnderlineOffset: "2px",
                      }}
                      name="viewDetails_btn"
                    >
                      View&nbsp;details
                    </button>
                  </div>
                  {visibleDescriptions[index] && (
                    <p className="mt-2 text-gray-600">{descriptions[index]}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Hero section ends here */}
          <div className="mx-[3%]">
            <p
              className="title my-[8%] lg:my-[4%] text-right text-xl md:text-3xl 2xl:text-4xl"
              style={{ letterSpacing: "2px" }}
            >
              CAN'T FIND WHAT YOU'RE LOOKING?
              <br />
              SEND US A MESSAGE NOW!
            </p>
          </div>
          {/* Contact section starts from here */}

          <div className="mx-[3%] mt-[6%] lg:mt-[2%] flex flex-col lg:flex-row lg:items-center lg:mx-[10%]">
            <div className="mx-[3%] bg-[#C6BFB0] rounded-xl px-[6%] lg:px-[2%] lg:py-[1%] lg:w-[60%]">
              <p
                className="title my-[8%] lg:my-[4%] text-xl md:text-3xl 2xl:text-4xl"
                style={{ letterSpacing: "2px" }}
              >
                SEND A MESSAGE
              </p>

              <div className="flex flex-col my-[3%]">
                <label className="text-[12px] md:text-sm 2xl:text-lg">
                  Full Name*
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[3%] py-[2%]"
                />
              </div>

              <div className="flex my-[3%]">
                <div className="flex flex-col w-[30%] mr-[3%]">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">
                    Phone Code*
                  </label>
                  <input
                    type="text"
                    name="phoneCode"
                    value={form.phoneCode}
                    onChange={handleChange}
                    className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[6%] py-[4%]"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">
                    Phone Number*
                  </label>
                  <input
                    type="text"
                    name="phoneNumber"
                    value={form.phoneNumber}
                    onChange={handleChange}
                    className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[3%] py-[2%]"
                  />
                </div>
              </div>

              <div className="flex flex-col my-[3%]">
                <label className="text-[12px] md:text-sm 2xl:text-lg">
                  Select Your Topic*
                </label>
                <div className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[3%] py-[2%]">
                  <select
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                    className="select_style bg-transparent outline-none w-full"
                  >
                    <option value="" disabled hidden>
                      select
                    </option>
                    <option value="Inquiry">Inquiry</option>
                    <option value="Partner">Partner</option>
                    <option value="Concierge Services">
                      Concierge Services
                    </option>
                    <option value="Others">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col mb-[2%] mt-[3%]">
                <label className="text-[12px] md:text-sm 2xl:text-lg">
                  Message*
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[3%] py-[2%] h-[8em]"
                />
              </div>
              <button
                className="flex my-[3%] lg:my-[2%] border-[1px] hover:border-[#333333] hover:bg-transparent hover:text-[#333333] rounded-full px-[4%] py-[0.3%] bg-[#333333] text-white lg:text-[14px] 2xl:text-2xl"
                onClick={handleSubmit}
                name="send_btn"
              >
                SEND
              </button>
            </div>
            <br className="lg:hidden" />

            <div className="mx-[3%] flex flex-col lg:w-[35%]">
              {ContactUs.map((contact, index) => (
                <div
                  key={index}
                  className="flex border border-black rounded-2xl p-[3%] my-[3%] lg:my-[2%]"
                >
                  <div className="mr-[5%] flex items-center">
                    <img
                      className="h-10 w-10 lg:h-12 lg:w-12"
                      src={contact.image}
                      alt="Img"
                    />
                  </div>
                  <div className="w-[80%]">
                    <p className="font-semibold">{contact.heading}</p>
                    <p className="text-[12px] md:text-sm 2xl:text-lg leading-4">
                      {contact.text1}
                    </p>
                    <p className="text-[12px] md:text-sm 2xl:text-lg">
                      {contact.text2}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Contact section ends here */}
        </div>
        <br />
      </div>
      <Footer />
    </div>
  );
};

export default FAQs;
