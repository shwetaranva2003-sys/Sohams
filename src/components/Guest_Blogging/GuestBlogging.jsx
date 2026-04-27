import React from "react";
import { HiLink } from "react-icons/hi2";
import { TfiMedallAlt } from "react-icons/tfi";
import { IoNewspaper, IoHome } from "react-icons/io5";
// import "../Home/Home.css";
// import Header from "../Header/Header";
// import Footer from "../Footer/Footer";

function GuestBlogging() {

  const [openIndex, setOpenIndex] = React.useState(null);
  const items = [
  {
    title: "WORDCOUNT & ORIGINALITY",
    desc: (
      <>
        <p>
          We publish original, experience-led stories  from first-hand knowledge, with real details and a clear point of view.
        </p>

        <br />

        <p className="font-semibold">Recommended length</p>
        <ul className="list-disc pl-5">
          <li>1,000–1,800 words (best for depth + readability)</li>
          <li>Long-form is welcome if it stays engaging and well-structured</li>
        </ul>

        <br />

        <p className="font-semibold">Originality rules</p>
        <ul className="list-disc pl-5">
          <li>Must be unpublished and not repurposed/spun from existing articles</li>
          <li>No templated “SEO-style” writing</li>
          <li>If your trip/stay was hosted/discounted, disclose it in the pitch</li>
        </ul>

        <br />

        <p className="font-semibold">AI note</p>   
        <p>
          You may use tools for outlining, but the final submission must be 
          human-written, verified, and unique.
        </p>
      </>
    ),
  },
  {
    title: "LINKING POLICY",
    desc: (
      <>
        <p>
          Links should help the reader, not serve the writer.
        </p>

        <br />

        <p className="font-semibold">What’s allowed</p>
        <ul className="list-disc pl-5">
          <li>1–2 relevant links to your portfolio/website (only if it adds context)</li>
          <li>Helpful references (maps, official pages, credible resources)</li>
        </ul>

        <br />

        <p className="font-semibold">What’s not allowed</p>
        <ul className="list-disc pl-5">
          <li>Keyword-stuffed links, link exchanges, paid link placements</li>
          <li>Irrelevant backlinks, affiliate-heavy linking, or promotional link dumps</li>
          <li>Over-linking within the body</li>
        </ul>

        <br />

        <p className="font-semibold">Editorial discretion</p>
        <p>
          Link placement and attributes (do-follow / no-follow) are decided by the editorial team, based on relevance and quality.
        </p>
      </>
    ),
  },
  {
    title: "IMAGES POLICY",
    desc: (
      <>
        <p>
          Strong visuals are encouraged, especially when they add atmosphere and clarity. 
        </p>

        <br />

        <p className="font-semibold">Image quality</p>
        <ul className="list-disc pl-5">
          <li>Prefer original photography</li>
          <li>Minimum 2000px on the longer side (clean, sharp, well-lit)</li>
        </ul>

        <br />

        <p className="font-semibold">Usage rights</p>
        <ul className="list-disc pl-5">
          <li>Only submit images you own or have permission to use</li>
          <li>If using any third-party images, include source + usage rights</li>
        </ul>

        <br />

        <p className="font-semibold">Best practice</p>
        <ul className="list-disc pl-5">
          <li>Add short captions where needed</li>
          <li>Avoid heavy watermarks, low-res screenshots, or overly edited visuals</li>
        </ul>
      </>
    ),
  },
  {
    title: "EDITING RIGHTS",
    desc: (
      <>
        <p>
          To keep a consistent reading experience, we may edit submissions before publishing.
        </p>

        <br />

        <p className="font-semibold">What we may edit</p>
        <ul className="list-disc pl-5">
          <li>Headline, intro, pacing, grammar, formatting, and clarity</li>
          <li>Subheadings, flow, and readability improvements</li>
          <li>Minor factual corrections or requests for verification</li>
        </ul>

        <br />

        <p className="font-semibold">What we won’t do</p>
        <ul className="list-disc pl-5">
          <li>Change the core meaning or your voice without a reason</li>
          <li>Publish anything that feels promotional or unverified</li>
        </ul>

        <br />

        <p className="font-semibold">Revisions</p>
        <ul className="list-disc pl-5">
          <li>If needed, we’ll request a revision round before final approval.</li>
        </ul>
      </>
    ),
  },
  {
    title: "RESPONSE TIMELINE",
    desc: (
      <>
        <p>
          We review carefully, quality over speed. 
        </p>

        <br />

        <p className="font-semibold">Typical response time</p>
        <ul className="list-disc pl-5">
          <li>7–14 working days for pitch review (can vary during peak seasons)</li>
        </ul>

        <br />

        <p className="font-semibold">If accepted</p>
        <ul className="list-disc pl-5">
          <li>You’ll receive next steps and a publish window estimate</li>
          <li>We may request edits before confirming a final publish date</li>
        </ul>

        <br />

        <p className="font-semibold">Follow-up</p>
        <ul className="list-disc pl-5">
          <li>If you haven’t heard back after 14 working days, feel free to follow up with your pitch details.</li>
        </ul>
      </>
    ),
  },
];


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

  return (
    <div>
      {/* <Header /> */}
      <br />
      <div className="bg-[#FAFAFA] pt-[12%] lg:pt-[5%] 2xl:pt-[6%]">
        <div className="text-[14px] md:text-xl lg:text-[16px] 2xl:text-2xl leading-6 md:leading-8 lg:leading-7 2xl:leading-10">
         
          <div className="mx-[3%]">
            <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
              <div className="font-Montserrat">
                <p className="page_heading text-[12px] md:text-sm 2xl:text-lg leading-4 uppercase">
                  Write-for-us
                </p>
                <h1 className="mt-3 lg:w-[60%] text-[16px] md:text-xl lg:text-[24px] 2xl:text-2xl lg:leading-9">
                Share<span className="text-[#636363]"> Stories </span>
                That Inspire{" "}<span className="text-[#636363]">Travel</span>
                </h1>

                <p className="mt-3 text-[16px] md:text-xl lg:text-[24px] 2xl:text-xl lg:leading-9">
                  We welcome writers, travel experts, and storytellers who understand luxury, slow travel, and meaningful stays.
                </p>

                <button className="bg-[#2f2f2f] text-white mt-5 px-6 py-0 rounded-full border border-[#2f2f2f] hover:bg-white hover:text-[#2f2f2f] transition">
                  Submit Your Pitch
                </button>
              </div>

              <div className="flex justify-center md:justify-end">
                <div className="rounded-xl overflow-hidden shadow-lg border-8 border-[#877D6F]">
                  <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                    alt="Beach"
                    className="w-[400px] h-[260px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="px-0">
            <div className="bg-[#EFEFEF] py-20">
              <div className="max-w-7xl mx-auto px-6">
                <h2 className="title text-center text-[#877D6F] text-xl md:text-3xl 2xl:text-4xl mb-12 uppercase"
                style={{ letterSpacing: "2px" }}>
                  Why Write for Soham Villas
                </h2>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-3xl mb-4 flex items-center justify-center">
                      <TfiMedallAlt />
                    </div>
                    <p className="text-base text-black">
                      Get published on a luxury travel platform
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-3xl mb-4 flex justify-center items-center">
                      <HiLink />
                    </div>
                    <p className="text-base text-black">
                      Do-follow backlink (editorial discretion)
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-3xl mb-4 flex items-center justify-center">
                      <IoNewspaper />
                    </div>
                    <p className="text-base text-gray-700">
                      Feature your byline & portfolio
                    </p>
                  </div>

                  <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                    <div className="text-3xl mb-4 flex justify-center items-center">
                      <IoHome />
                    </div>
                    <p className="text-base text-gray-700">
                      Reach premium travellers & villa seekers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* <div className="mx-[3%]">
          <div className="max-w-7xl mx-auto px-6 pt-24 pb-24 grid lg:grid-cols-2 lg:gap-14 gap-0 items-start">

              <div>
                <div className="rounded-2xl overflow-hidden mb-10">
                  <img
                    src="https://images.unsplash.com/photo-1468413253725-0d5181091126?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YmVhY2h8ZW58MHx8MHx8fDA%3D"
                    alt="Beach aerial"
                    className="w-full h-[320px] object-cover"
                  />
                </div>

                <h3 className="title text-[#877D6F] mb-4 uppercase text-xl md:text-3xl 2xl:text-4xl"
                style={{ letterSpacing: "2px" }}
                >
                  What We're Looking For
                </h3>

                <p className="text-lg leading-loose mb-8 max-w-2xl">
                  We’re interested in original, experience-led stories that add real
                  value to travellers exploring Goa and luxury villa stays. We do not
                  accept generic SEO articles, spun content, or AI-generated
                  submissions. Every pitch should reflect first-hand insight,
                  thoughtful storytelling, and a clear point of view.
                </p>

                <div className="flex flex-wrap gap-3">
                  {[
                    "Luxury Travel",
                    "Goa Experiences",
                    "Private Villa Living",
                    "Private Villa Living",
                    "Family & Group Travel",
                    "Remote Work & Long Stays",
                    "Slow Travel & Culture",
                    "Wellness, Nature & Mindful Escapes",
                  ].map((tag, i) => (
                    <span
                      key={i}
                      className="text-sm px-4 py-2 rounded-lg bg-[#7b6a55] text-white transition"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
                                        
              <div className="grid gap-12">   
                <div className="rounded-2xl overflow-hidden w-[80%] ml-auto mt-20">
                  <img
                    src="https://www.treebo.com/blog/wp-content/uploads/2018/04/Church-of-Our-Lady-of-Immaculate-Conception.jpg"
                    alt="Church Goa"
                    className="w-full h-[230px] object-cover"
                  />
                </div>

                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                    alt="Palm beach"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div> */}

          <div className="mx-[3%]">
          <div className="max-w-7xl mx-auto px-6 pt-24 pb-24 flex flex-col gap-14">
            
           <div className="grid lg:grid-cols-2 lg:gap-10 items-center">
           
            <div className="rounded-2xl overflow-hidden h-[400px]">
              <img
                src="https://images.unsplash.com/photo-1468413253725-0d5181091126?fm=jpg&q=60&w=3000&auto=format&fit=crop"
                alt="Beach aerial"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-end h-[400px]">
              <div className="rounded-2xl overflow-hidden h-[230px] w-[80%] lg:ml-28">
                <img
                  src="https://www.treebo.com/blog/wp-content/uploads/2018/04/Church-of-Our-Lady-of-Immaculate-Conception.jpg"
                  alt="Church Goa"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

            <div className="grid lg:grid-cols-2 gap-10 items-stretch">
  
            <div className="flex flex-col justify-between">
              <h3
                className="title text-[#877D6F] mb-4 uppercase text-xl md:text-3xl 2xl:text-4xl"
                style={{ letterSpacing: "2px" }}
              >
                What We're Looking For
              </h3>

              <p className="text-lg leading-loose mb-8 max-w-2xl">
                We’re interested in original, experience-led stories that add real
                value to travellers exploring Goa and luxury villa stays. We do not
                accept generic SEO articles, spun content, or AI-generated
                submissions. Every pitch should reflect first-hand insight,
                thoughtful storytelling, and a clear point of view.
              </p>

              <div className="flex flex-wrap gap-3">
                {[
                  "Luxury Travel",
                  "Goa Experiences",
                  "Private Villa Living",
                  "Family & Group Travel",
                  "Remote Work & Long Stays",
                  "Slow Travel & Culture",
                  "Wellness, Nature & Mindful Escapes",
                ].map((tag, i) => (
                  <span
                    key={i}
                    className="text-sm px-4 py-2 rounded-lg bg-[#7b6a55] text-white transition hover:bg-[#5e5141] cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-full">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                alt="Palm beach"
                className="w-full h-full object-cover"
              />
            </div>

          </div>


          </div>
        </div>

          {/* <div className="mx-[3%]">
            <div className="max-w-6xl mx-auto px-5 pt-0 pb-20">
              <h2 className="text-center tracking-wide mb-16 text-[#877D6F] text-xl md:text-3xl 2xl:text-4xl">
                GUIDELINES
              </h2>

              <div className="space-y-6">
                {items.map((item, i) => {
                  const isOpen = openIndex === i;

                  return (
                    <div
                      key={i}
                      className={`border border-gray-200 rounded-2xl lg:rounded-full transition-all duration-300 ${
                        isOpen ? "bg-white shadow-sm" : "bg-transparent"
                      }`}
                    >
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        className="w-full flex items-center justify-between px-3 py-5 md:px-10 md:py-3"
                      >
                        <div className="flex items-center gap-6 md:gap-10">
                          <span className=" text-black">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="uppercase text-black text-left">
                            {item.title}
                          </span>
                        </div>

                        <span className="hover:underline text-black whitespace-nowrap">
                          {isOpen ? "View details" : "View details"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6 md:px-10 md:pb-8 text-[#636363] leading-relaxed">
                          {item.desc}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div> */}
          <div className="mx-[3%]">
            <div className="max-w-6xl mx-auto px-5 pt-0 pb-20">
              <h2 className="title text-center tracking-wide mb-16 text-[#877D6F] text-xl md:text-3xl 2xl:text-4xl"
              style={{ letterSpacing: "2px" }}
              >
                GUIDELINES
              </h2>

              <div className="space-y-6">
                {items.map((item, i) => {
                  const isOpen = openIndex === i;

                  return (
                    <div
                      key={i}
                      className={`border border-gray-200 rounded-2xl lg:rounded-3xl transition-all duration-300 ${
                        isOpen ? "bg-white shadow-sm" : "bg-transparent"
                      }`}
                    > 
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        className="w-full flex items-center justify-between px-3 py-5 md:px-10 md:py-3">
                        <div className="flex items-center gap-6 md:gap-10">
                          <span className="text-black">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="uppercase text-black text-left">
                            {item.title}
                          </span>
                        </div>

                        <span className="hover:underline text-black whitespace-nowrap">
                          View details
                        </span>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6 md:px-10 md:pb-8 text-[#636363] leading-relaxed">
                          {item.desc}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* form */}
          <div className="mx-[3%] mt-[6%] lg:mt-[2%] flex flex-col lg:flex-row lg:items-center lg:mx-[10%]">
           
            <div className="mx-[3%] bg-[#C6BFB0] rounded-xl px-[6%] lg:px-[4%] py-[6%] lg:py-[3%] lg:w-[60%]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">Name*</label>
                  <input className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[4%] py-[1%]" />
                </div>

                <div className="flex flex-col">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">Email*</label>
                  <input className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[4%] py-[1%]" />
                </div>

                <div className="flex flex-col">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">
                    Website / Portfolio
                  </label>
                  <input className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[4%] py-[1%]" />
                </div>

                <div className="flex flex-col">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">Topic*</label>
                  <div className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[4%] py-[1%]">
                    <select className="bg-transparent outline-none w-full">
                      <option value="" disabled selected hidden>
                        select
                      </option>
                      <option>Luxury Travel</option>
                      <option>Goa Experiences</option>
                      <option>Private Villa Living</option>
                      <option>Family & Group Travel</option>
                      <option>Remote Work & Long Stays</option>
                      <option>Slow Travel & Culture</option>
                      <option>Wellness, Nature & Mindful Escapes</option>
                    </select>
                  </div>
                </div>

                <div className="md:col-span-2 flex flex-col">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">
                    Pitch Summary*
                  </label>
                  <textarea
                    rows="4"
                    className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[4%] py-[1%] resize-none"
                  />
                </div>

                <div className="md:col-span-2 flex flex-col">
                  <label className="text-[12px] md:text-sm 2xl:text-lg">
                    Article Link / Google Doc URL
                  </label>
                  <input className="bg-transparent border border-black outline-[#877D6F] rounded-lg px-[4%] py-[1%]" />
                </div>
              </div>

              <button className="flex mt-[6%] border-[1px] hover:border-[#333333] hover:bg-transparent hover:text-[#333333] rounded-full px-[6%] py-[1%] bg-[#333333] text-white lg:text-[14px] 2xl:text-2xl">
                SEND
              </button>
            </div>

            <br className="lg:hidden" />

            {/* CONTACT INFO CARDS */}
            <div className="mx-[3%] flex flex-col lg:w-[35%]">
              {ContactUs.map((contact, index) => (
                <div
                  key={index}
                  className="flex border border-black rounded-2xl p-[1%] my-[3%] lg:my-[2%]"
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


        </div>
        <br />
      </div>
      {/* <Footer /> */}
    </div>
  );
};

export default GuestBlogging;
