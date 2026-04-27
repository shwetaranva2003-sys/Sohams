import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CgTemplate } from "react-icons/cg";
import { FaDownload } from "react-icons/fa6";
const BrochurePDF = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  console.log(id);
  const [brochure, setBrochure] = useState(null);
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // const BrochureData = [
  //   {
  //     id: 1,
  //     villa: {
  //       logo: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9fc19416-6ee2-42fd-bc5a-4f0b5dc29800/public",
  //       title: "The Villa Name",
  //       text: "Explore a luxury villa.",
  //       mainImage:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9b13702d-d1cd-4dee-db7b-41283ea42600/public",
  //       signature: "Arpora, North Goa",
  //       contact: {
  //         website: "www.zorbastays.com",
  //         email: "info@zorbastays.com",
  //         phones: "63552-31066, 98750-28066",
  //       },
  //     },

  //     amenities: {
  //       logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",

  //       items: [
  //         {
  //           name: "Twin Serenity Pools",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/38baf459-b4a1-46a8-07b3-f44a552d5700/public",
  //         },
  //         {
  //           name: "5 EN-SUITE BEDROOMS",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/06e7dd94-ed3d-4b6e-15d4-f2217c3cf900/public",
  //         },
  //         {
  //           name: "Private Chef on Call",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/f3d9b4f4-5b09-4d81-7ab6-089ed2823300/public",
  //         },
  //         {
  //           name: "SCENIC VIEWS",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/5e713758-7d3d-4060-33fb-721ad7532e00/public",
  //         },
  //         {
  //           name: "WIFI",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/1a095f92-8093-44d6-8865-87528b883400/public",
  //         },
  //         {
  //           name: "GARDENS AND OUTDOOR SPACES",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/196104dc-f22e-4bc4-a0e7-54876564b200/public",
  //         },
  //         {
  //           name: "KITCHEN ESSENTIALS",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/82b84600-29c2-4c6a-dba0-b693efa3ee00/public",
  //         },
  //         {
  //           name: "POWER BACKUP",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/66c1654e-17e2-429a-ef3c-8edb9fbfbc00/public",
  //         },
  //         {
  //           name: "EVENING TURNDOWN SERVICE",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/b7f24198-46a9-4d9d-5677-899fa62cf300/public",
  //         },
  //         {
  //           name: "TOWELS AND TOILETRIES",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/d931ddba-e976-439f-01c8-d09cb9a09500/public",
  //         },
  //       ],
  //     },

  //     theVilla: {
  //       logo: "https://zorbastays.com/android-chrome-512x512.png",

  //       image:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/7fab0b88-0aa1-405c-f458-6fb18fae3300/public",

  //       paragraph1:
  //         "Nestled in the serene locale of Lotoulim, South Goa, Villa ZST-G-807 is a beautifully laid-out 8-bedroom retreat designed for comfort and leisure. Each en-suite bedroom offers privacy and modern amenities, while the shared swimming pool, garden, and expansive lawn create inviting spaces for relaxation. The villa features a fully equipped kitchen, cozy living areas, and an inviting bar, complemented by indoor games for entertainment.",
  //       paragraph2: "Your Private Forest-View Sanctuary Awaits",
  //     },

  //     curation: {
  //       title: "The way we curate.",
  //       footerWebsite: "www.zorbastays.com",
  //       steps: [
  //         {
  //           heading: "We Choose with Care",
  //           description:
  //             "Every Zorba stay is personally verified for its design, service, and sense of place.",
  //         },
  //         {
  //           heading: "We Understand Your “Why” Before the “Where”",
  //           description:
  //             "Every journey begins with intent. We craft stays that reflect your purpose, your people, and the memories you seek to create.",
  //         },
  //         {
  //           heading: "We’re Your Constant Point of Support",
  //           description:
  //             "From the first conversation to your final day, our team ensures every detail flows seamlessly.",
  //         },
  //         {
  //           heading: "We Bring Access, Not Aggregation",
  //           description:
  //             "Our collection opens doors to stays and experiences you won’t find online, offered through trust and discovery.",
  //         },
  //         {
  //           heading: "Beyond Travel — We Stay in Touch",
  //           description:
  //             "We stay connected beyond your travels - inspiring your next journey with new destinations and discoveries.",
  //         },
  //       ],
  //     },

  //     gallery: {
  //       signature: "A private pool",
  //       logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     living: {
  //       logo: "https://zorbastays.com/android-chrome-512x512.png",
  //       livingImage:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       paragraph1:
  //         "The living room invites you to unwind with its plush sofa sets, cozy sofa chairs, and an elegant center table, perfect for gathering with friends and family. Stay cool and relaxed with the room's AC and fans, ensuring a comfortable ambiance at all times.",
  //       paragraph2:
  //         "For those who enjoy entertaining, the bar area is a delightful addition, making it easy to host memorable evenings. The fully equipped kitchen, fitted with all the necessary appliances, offers convenience for preparing meals. Enjoy these culinary creations at the expansive 10-seater dining table, where you can savor your meals in style and comfort.",
  //     },

  //     kitchenDining: {
  //       title: "Kitchen & Dining",
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     bedrooms: {
  //       logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
  //       bedroomImage:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       paragraph1:
  //         "Step into the inviting living area, where comfort meets style. With plush sofa sets, cozy chairs, and a chic center table, the space is perfect for unwinding. Enjoy the cool ambiance provided by AC and fans, ensuring a relaxing experience every time.",
  //       paragraph2:
  //         "The adjacent closed kitchen is a chef's delight, fully equipped with modern appliances and ample storage. Share meals at the elegant 10-seater dining table, ideal for hosting gatherings and creating lasting memories in a cozy, well-appointed setting.",
  //     },

  //     bedroomGallery: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     bedroomGallery2: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed2: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/e61c2463-c44f-4470-5682-a7e8d8835a00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed3: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //       ],
  //     },

  //     bedroomGallery3: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     commonAreas: {
  //       title: "Common Areas",
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     bedroomGallery4: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGallery5: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed4: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/e61c2463-c44f-4470-5682-a7e8d8835a00/public",
  //       ],
  //     },

  //     bedroomGallery6: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGallery7: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     services: {
  //       section1: {
  //         title: "Feel Every Destination",
  //         description:
  //           "We go beyond stays — we craft journeys. Whether you're an Indian traveler rediscovering your own country or a global guest exploring its essence for the first time, our travel guides help you experience each destination through local eyes. From curated recommendations on where to go and what to taste, to hidden gems known only to the locals, we ensure you feel the true rhythm of every state. Think of us as your personal storytellers, guiding you through India's culture, landscapes, and soul — one unforgettable stay at a time.",
  //         bannerText: "Check Travel Guide for Your Stay",
  //       },
  //       section2: {
  //         title: "Concierge at Your Service",
  //         description:
  //           "We believe the finest journeys come with thoughtful care. Our concierge service is here to make every moment effortless — from arranging local experiences and private transfers to curating special dining or celebration moments. Whether you're an Indian guest or a traveler from afar, our team ensures every detail feels personal and seamless. Just tell us what you need, and we'll make it happen — with warmth, precision, and a touch of Zorba charm.",
  //         bannerText: "Explore Concierge Services",
  //       },
  //     },

  //     aboutZorba: {
  //       title: "About Zorba",

  //       heading: "Find your self in nature.",

  //       paragraph1:
  //         "Zorba was born from the slow realization that everyone we've assisted or known over the years, have all wanted very different kinds of travel experiences. But even with all the differences, what anchored them together was the singular belief in the human & nature connection, a belief that there can be very few pleasures as universal and as pure as the simple feeling of sand between your toes on a beach or the sensation of walking barefoot on fresh green grass.",
  //       paragraph2:
  //         "This has become our attempt with Zorba Stays, to assist people in having an honest beautiful experience that they've always wanted.",
  //       paragraph3:
  //         "Zorba Stays is our hope to assist people in exploring the beautiful landscapes of our country, from the warm beaches of Goa to the serene valleys of Uttarakhand and beyond. Whether someone is looking for meditation or a collective celebration- a marriage or a party, we want to invite everyone, as long as they're seeking an honest, beautiful experience. Come explore with us and realize this dream together at Zorba Stays.",
  //     },

  //     backCover: {
  //       logo: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public",
  //       quoteLine1: "Indulge in the extraordinary;",
  //       quoteLine2: "life's too short for ordinary",
  //       contact: {
  //         website: "www.zorbastays.com",
  //         email: "info@zorbastays.com",
  //         phones: "63552-31066, 98750-28066",
  //       },
  //     },
  //   },

  //   {
  //     id: 2,
  //     villa: {
  //       logo: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9fc19416-6ee2-42fd-bc5a-4f0b5dc29800/public",
  //       title: "House of Basho",
  //       text: "Explore a luxury villa.",
  //       mainImage:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9b13702d-d1cd-4dee-db7b-41283ea42600/public",
  //       signature: "Arpora, North Goa",
  //       contact: {
  //         website: "www.zorbastays.com",
  //         email: "info@zorbastays.com",
  //         phones: "63552-31066, 98750-28066",
  //       },
  //     },

  //     amenities: {
  //       logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",

  //       items: [
  //         {
  //           name: "Twin Serenity Pools",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/38baf459-b4a1-46a8-07b3-f44a552d5700/public",
  //         },
  //         {
  //           name: "5 EN-SUITE BEDROOMS",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/06e7dd94-ed3d-4b6e-15d4-f2217c3cf900/public",
  //         },
  //         {
  //           name: "Private Chef on Call",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/f3d9b4f4-5b09-4d81-7ab6-089ed2823300/public",
  //         },
  //         {
  //           name: "SCENIC VIEWS",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/5e713758-7d3d-4060-33fb-721ad7532e00/public",
  //         },
  //         {
  //           name: "WIFI",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/1a095f92-8093-44d6-8865-87528b883400/public",
  //         },
  //         {
  //           name: "GARDENS AND OUTDOOR SPACES",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/196104dc-f22e-4bc4-a0e7-54876564b200/public",
  //         },
  //         {
  //           name: "KITCHEN ESSENTIALS",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/82b84600-29c2-4c6a-dba0-b693efa3ee00/public",
  //         },
  //         {
  //           name: "POWER BACKUP",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/66c1654e-17e2-429a-ef3c-8edb9fbfbc00/public",
  //         },
  //         {
  //           name: "EVENING TURNDOWN SERVICE",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/b7f24198-46a9-4d9d-5677-899fa62cf300/public",
  //         },
  //         {
  //           name: "TOWELS AND TOILETRIES",
  //           imgSrc:
  //             "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/d931ddba-e976-439f-01c8-d09cb9a09500/public",
  //         },
  //       ],
  //     },

  //     theVilla: {
  //       logo: "https://zorbastays.com/android-chrome-512x512.png",

  //       image:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/7fab0b88-0aa1-405c-f458-6fb18fae3300/public",

  //       paragraph1:
  //         "Nestled in the serene locale of Lotoulim, South Goa, Villa ZST-G-807 is a beautifully laid-out 8-bedroom retreat designed for comfort and leisure. Each en-suite bedroom offers privacy and modern amenities, while the shared swimming pool, garden, and expansive lawn create inviting spaces for relaxation. The villa features a fully equipped kitchen, cozy living areas, and an inviting bar, complemented by indoor games for entertainment.",
  //       paragraph2: "Your Private Forest-View Sanctuary Awaits",
  //     },

  //     curation: {
  //       title: "The way we curate.",
  //       footerWebsite: "www.zorbastays.com",
  //       steps: [
  //         {
  //           heading: "We Choose with Care",
  //           description:
  //             "Every Zorba stay is personally verified for its design, service, and sense of place.",
  //         },
  //         {
  //           heading: "We Understand Your “Why” Before the “Where”",
  //           description:
  //             "Every journey begins with intent. We craft stays that reflect your purpose, your people, and the memories you seek to create.",
  //         },
  //         {
  //           heading: "We’re Your Constant Point of Support",
  //           description:
  //             "From the first conversation to your final day, our team ensures every detail flows seamlessly.",
  //         },
  //         {
  //           heading: "We Bring Access, Not Aggregation",
  //           description:
  //             "Our collection opens doors to stays and experiences you won’t find online, offered through trust and discovery.",
  //         },
  //         {
  //           heading: "Beyond Travel — We Stay in Touch",
  //           description:
  //             "We stay connected beyond your travels - inspiring your next journey with new destinations and discoveries.",
  //         },
  //       ],
  //     },

  //     gallery: {
  //       signature: "A private pool",
  //       logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     living: {
  //       logo: "https://zorbastays.com/android-chrome-512x512.png",
  //       livingImage:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       paragraph1:
  //         "The living room invites you to unwind with its plush sofa sets, cozy sofa chairs, and an elegant center table, perfect for gathering with friends and family. Stay cool and relaxed with the room's AC and fans, ensuring a comfortable ambiance at all times.",
  //       paragraph2:
  //         "For those who enjoy entertaining, the bar area is a delightful addition, making it easy to host memorable evenings. The fully equipped kitchen, fitted with all the necessary appliances, offers convenience for preparing meals. Enjoy these culinary creations at the expansive 10-seater dining table, where you can savor your meals in style and comfort.",
  //     },

  //     kitchenDining: {
  //       title: "Kitchen & Dining",
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     bedrooms: {
  //       logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
  //       bedroomImage:
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       paragraph1:
  //         "Step into the inviting living area, where comfort meets style. With plush sofa sets, cozy chairs, and a chic center table, the space is perfect for unwinding. Enjoy the cool ambiance provided by AC and fans, ensuring a relaxing experience every time.",
  //       paragraph2:
  //         "The adjacent closed kitchen is a chef's delight, fully equipped with modern appliances and ample storage. Share meals at the elegant 10-seater dining table, ideal for hosting gatherings and creating lasting memories in a cozy, well-appointed setting.",
  //     },

  //     bedroomGallery: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     bedroomGallery2: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed2: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/e61c2463-c44f-4470-5682-a7e8d8835a00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed3: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //       ],
  //     },

  //     bedroomGallery3: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     commonAreas: {
  //       title: "Common Areas",
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/f42f412c-1560-4eb9-bd71-27d5d9da6f00/public",
  //       ],
  //     },

  //     bedroomGallery4: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGallery5: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGalleryMixed4: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/68e44cb2-e361-42cf-9d25-5439cc245b00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/e61c2463-c44f-4470-5682-a7e8d8835a00/public",
  //       ],
  //     },

  //     bedroomGallery6: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     bedroomGallery7: {
  //       images: [
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //         "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/8daeb5b7-4502-4a29-e361-afd1b8a00d00/public",
  //       ],
  //     },

  //     services: {
  //       section1: {
  //         title: "Feel Every Destination",
  //         description:
  //           "We go beyond stays — we craft journeys. Whether you're an Indian traveler rediscovering your own country or a global guest exploring its essence for the first time, our travel guides help you experience each destination through local eyes. From curated recommendations on where to go and what to taste, to hidden gems known only to the locals, we ensure you feel the true rhythm of every state. Think of us as your personal storytellers, guiding you through India's culture, landscapes, and soul — one unforgettable stay at a time.",
  //         bannerText: "Check Travel Guide for Your Stay",
  //       },
  //       section2: {
  //         title: "Concierge at Your Service",
  //         description:
  //           "We believe the finest journeys come with thoughtful care. Our concierge service is here to make every moment effortless — from arranging local experiences and private transfers to curating special dining or celebration moments. Whether you're an Indian guest or a traveler from afar, our team ensures every detail feels personal and seamless. Just tell us what you need, and we'll make it happen — with warmth, precision, and a touch of Zorba charm.",
  //         bannerText: "Explore Concierge Services",
  //       },
  //     },

  //     aboutZorba: {
  //       title: "About Zorba",

  //       heading: "Find your self in nature.",

  //       paragraph1:
  //         "Zorba was born from the slow realization that everyone we've assisted or known over the years, have all wanted very different kinds of travel experiences. But even with all the differences, what anchored them together was the singular belief in the human & nature connection, a belief that there can be very few pleasures as universal and as pure as the simple feeling of sand between your toes on a beach or the sensation of walking barefoot on fresh green grass.",
  //       paragraph2:
  //         "This has become our attempt with Zorba Stays, to assist people in having an honest beautiful experience that they've always wanted.",
  //       paragraph3:
  //         "Zorba Stays is our hope to assist people in exploring the beautiful landscapes of our country, from the warm beaches of Goa to the serene valleys of Uttarakhand and beyond. Whether someone is looking for meditation or a collective celebration- a marriage or a party, we want to invite everyone, as long as they're seeking an honest, beautiful experience. Come explore with us and realize this dream together at Zorba Stays.",
  //     },

  //     backCover: {
  //       logo: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public",
  //       quoteLine1: "Indulge in the extraordinary;",
  //       quoteLine2: "life's too short for ordinary",
  //       contact: {
  //         website: "www.zorbastays.com",
  //         email: "info@zorbastays.com",
  //         phones: "63552-31066, 98750-28066",
  //       },
  //     },
  //   },
  // ];

  // const Property = BrochureData[0];
  // useEffect(() => {
  //   const fetchBrochure = async () => {
  //     try {
  //       const res = await fetch(
  //         `https://dash.zorbastays.com/web-backend/getBrochure/${id}`,
  //       );
  //       const json = await res.json();

  //       if (!json.success) throw new Error(json.message);

  //       setBrochure(json.data);
  //     } catch (err) {
  //       setError(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchBrochure();
  // }, [id]);
  useEffect(() => {
    const fetchBrochure = async () => {
      try {
        // 1. Fetch brochure data
        const res = await fetch(
          `https://dash.zorbastays.com/web-backend/getBrochure/${id}`,
        );
        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        setBrochure(json.data);

        // 2. Parse amenity IDs and fetch amenity details
        const amenityIds = JSON.parse(json.data.amenity_ids); // [8, 4]
        console.log("amenityIds:", amenityIds);
        const amenityRes = await fetch(
          `https://dash.zorbastays.com/web-backend/getAmenitiesById?ids=${amenityIds.join(",")}`,
        );
        const amenityJson = await amenityRes.json();
        console.log("amenityJson:", amenityJson);
        if (amenityJson.success) {
          setAmenities(amenityJson.data); // [{id, name, url}, ...]
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBrochure();
  }, [id]);
  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        {error}
      </div>
    );
  if (!brochure) return null;

  // ── map flat DB row → the shape your JSX already uses ──────────────
  const Property = {
    villa: {
      logo: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9fc19416-6ee2-42fd-bc5a-4f0b5dc29800/public",
      title: brochure.villa_name,
      text: brochure.top_text,
      mainImage: brochure.img_page1,
      signature: brochure.location,
      contact: {
        website: "www.zorbastays.com",
        email: "info@zorbastays.com",
        phones: "63552-31066, 98750-28066",
      },
    },

    // amenities: {
    //   logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
    //   items: JSON.parse(brochure.amenity_ids), // your stored amenity array
    // },
    amenities: {
      logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
      items: amenities.map((a) => ({
        name: a.name,
        imgSrc: a.url, // match whatever your DB column is named
      })),
    },
    theVilla: {
      logo: "https://zorbastays.com/android-chrome-512x512.png",
      image: brochure.img_page3,
      paragraph1: brochure.villa_desc1,
      paragraph2: brochure.villa_desc2,
    },

    curation: {
      title: brochure.the_title,
      footerWebsite: "www.zorbastays.com",
      steps: [
        { heading: brochure.curate_title1, description: brochure.curate_desc1 },
        { heading: brochure.curate_title2, description: brochure.curate_desc2 },
        { heading: brochure.curate_title3, description: brochure.curate_desc3 },
        { heading: brochure.curate_title4, description: brochure.curate_desc4 },
        { heading: brochure.curate_title5, description: brochure.curate_desc5 },
      ],
    },

    gallery: {
      signature: brochure.pool_title,
      logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
      images: [
        brochure.img_page5_1,
        brochure.img_page5_2,
        brochure.img_page5_3,
      ],
    },

    living: {
      logo: "https://zorbastays.com/android-chrome-512x512.png",
      livingImage: brochure.img_page6,
      paragraph1: brochure.living_desc1,
      paragraph2: brochure.living_desc2,
    },

    kitchenDining: {
      title: brochure.kitchen_title,
      images: [brochure.img_page7_1, brochure.img_page7_2],
    },

    bedrooms: {
      logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
      bedroomImage: brochure.img_page8,
      paragraph1: brochure.bed_desc1,
      paragraph2: brochure.bed_desc2,
    },

    bedroomGallery: { images: [brochure.img_page9_1, brochure.img_page9_2] },
    bedroomGallery2: { images: [brochure.img_page10_1, brochure.img_page10_2] },
    bedroomGalleryMixed: {
      images: [
        brochure.img_page11_1,
        brochure.img_page11_2,
        brochure.img_page11_3,
      ],
    },
    bedroomGalleryMixed2: {
      images: [
        brochure.img_page12_1,
        brochure.img_page12_2,
        brochure.img_page12_3,
      ],
    },
    bedroomGalleryMixed3: {
      images: [
        brochure.img_page13_1,
        brochure.img_page13_2,
        brochure.img_page13_3,
      ],
    },
    bedroomGallery3: { images: [brochure.img_page14_1, brochure.img_page14_2] },

    commonAreas: {
      title: brochure.common_areas,
      images: [brochure.img_page15_1, brochure.img_page15_2],
    },

    bedroomGallery4: { images: [brochure.img_page16_1, brochure.img_page16_2] },
    bedroomGallery5: { images: [brochure.img_page17_1, brochure.img_page17_2] },
    bedroomGalleryMixed4: {
      images: [
        brochure.img_page18_1,
        brochure.img_page18_2,
        brochure.img_page18_3,
      ],
    },
    bedroomGallery6: { images: [brochure.img_page19_1, brochure.img_page19_2] },
    bedroomGallery7: { images: [brochure.img_page20_1, brochure.img_page20_2] },

    services: {
      section1: {
        title: brochure.destination,
        description: brochure.destination_desc,
        bannerText: brochure.travel_title,
        link: brochure.travel_link,
      },
      section2: {
        title: brochure.service,
        description: brochure.service_desc,
        bannerText: brochure.concierge_title,
        link: brochure.concierge_link,
      },
    },

    aboutZorba: {
      title: brochure.nature,
      heading: brochure.nature_desc1,
      paragraph1: brochure.nature_desc2,
      paragraph2: brochure.nature_desc3,
      paragraph3: "",
    },

    backCover: {
      logo: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public",
      quoteLine1: "Indulge in the extraordinary;",
      quoteLine2: "life's too short for ordinary",
      contact: {
        website: "www.zorbastays.com",
        email: "info@zorbastays.com",
        phones: "63552-31066, 98750-28066",
      },
    },
  };
  const handleDownload = () => {
    window.print();
  };
  return (
    <div className="bg-white min-h-screen flex flex-col items-center py-10 gap-10 print:gap-0 print:py-0 print:p-0 print:bg-[#f8f7f6]">
      {/* DOWNLOAD BUTTON */}
      <div className="fixed right-5 bottom-14 flex justify-center py-6 print:hidden">
        <button
          onClick={handleDownload}
          className="flex gap-2 justify-center items-center bg-black text-white w-48 py-3 rounded-md tracking-widest text-sm hover:bg-green-800 transition duration-200 ease-linear"
        >
          <FaDownload />
          Download PDF
        </button>
      </div>

      <div className="fixed right-5 bottom-1 flex justify-center py-6 print:hidden">
        <button
          onClick={() => navigate("/PropertyBrochure")}
          className="flex gap-2 justify-center items-center border-2 border-black text-black font-semibold w-48 py-2.5 rounded-md tracking-widest text-sm hover:bg-black hover:text-white transition duration-200 ease-linear"
        >
          <CgTemplate />
          Back to Brochures
        </button>
      </div>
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

      {/* 1 COVER */}
      <div className="print-page bg-[#f8f7f6] shadow-md w-[210mm] min-h-[297mm] relative flex flex-col items-center p-12">
        <div className="absolute top-0 left-12 w-[1px] h-80 bg-gray-400"></div>
        <div className="absolute top-0 left-20 w-[1px] h-60 bg-gray-400"></div>

        <div className="mt-8 flex flex-col items-center">
          <img
            src={Property.villa.logo}
            alt={Property.villa.title}
            className="h-28 w-auto object-contain"
          />
        </div>

        <h2 className="mt-20 text-4xl PlayfairDisplay text-gray-800 tracking-wide">
          {Property.villa.title}
        </h2>

        <div className="mt-24 w-full relative group px-4">
          <p className="montserrat absolute -top-4 right-4 text-[10px] tracking-[0.2em] text-gray-800 uppercase">
            {Property.villa.text}
          </p>

          <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden">
            <img
              src={Property.villa.mainImage}
              alt={Property.villa.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -mt-2 right-0 transform z-10">
            <span className="windsong italic text-5xl text-gray-900">
              {Property.villa.signature}
            </span>
          </div>
        </div>

        <div className="montserrat absolute bottom-3">
          <div className="flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">
            <a
              href={`https://zorbastays.com/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{Property.villa.contact.website}</span>
            </a>

            <span className="h-3 w-[1px] bg-gray-400"></span>

            <a href={`mailto:info@zorbastays.com`}>
              <span>{Property.villa.contact.email}</span>
            </a>

            <span className="h-3 w-[1px] bg-gray-400"></span>

            <span>{Property.villa.contact.phones}</span>
          </div>
        </div>
      </div>

      {/* 2 AMENITIES */}
      {Array.from(
        { length: Math.ceil(Property.amenities.items.length / 10) },
        (_, i) => Property.amenities.items.slice(i * 10, i * 10 + 10),
      ).map((amenityGroup, pageIndex, allPages) => (
        <div
          key={pageIndex}
          className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 shadow-md relative flex flex-col"
        >
          {pageIndex === 0 && (
            <div className="mt-8 ml-6 flex-none">
              <h1 className="text-3xl PlayfairDisplay italic text-gray-800">The</h1>
              <h2 className="text-4xl PlayfairDisplay tracking-widest text-gray-800 uppercase mt-2">
                Amenities
              </h2>
            </div>
          )}

          <div
            className={`flex-grow flex items-start justify-center ${pageIndex === 0 ? "pt-20" : "pt-32"}`}
          >
            <div className="grid grid-cols-2 gap-y-12 gap-x-12 px-4 w-full">
              {amenityGroup.map((item, index) => (
                <div key={index} className="flex items-center space-x-6">
                  <div className="w-24 h-24 flex items-center justify-center flex-none">
                    <img
                      src={item.imgSrc}
                      alt={item.name}
                      className="max-w-full max-h-full object-contain brightness-0 grayscale"
                    />
                  </div>
                  <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-gray-800 leading-tight">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {pageIndex === allPages.length - 1 && (
            <div className="mt-auto mb-4 flex justify-center items-center space-x-4">
              <div className="w-12 h-[1px] bg-gray-400"></div>
              <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
                <img
                  src={Property.amenities.logo}
                  alt="logo"
                  className="w-8 h-5 brightness-0"
                />
              </div>
              <div className="w-12 h-[1px] bg-gray-400"></div>
            </div>
          )}
        </div>
      ))}

      {/*3 THE VILLA */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        {(() => {
          const totalChars =
            (Property.theVilla.paragraph1?.length || 0) +
            (Property.theVilla.paragraph2?.length || 0);

          const imageBottom =
            totalChars > 600 ? "bottom-[40px]" : "bottom-[170px]";
          const logoBottom =
            totalChars > 600 ? "bottom-[20px]" : "bottom-[70px]";

          return (
            <>
              <div className="mb-8 ml-1">
                <h1 className="text-3xl PlayfairDisplay italic text-gray-800 leading-tight">
                  The
                </h1>
                <h2 className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2">
                  Villa
                </h2>
              </div>

              <div
                className="montserrat flex flex-col ml-5 space-y-6 text-gray-800 tracking-widest text-base text-justify max-w-[92%]"
                style={{ wordSpacing: "1px" }}
              >
                <p>{Property.theVilla.paragraph1}</p>
                <p>{Property.theVilla.paragraph2}</p>
              </div>

              <div
                className={`absolute left-12 right-12 h-[430px] z-20 ${imageBottom}`}
              >
                <img
                  src={Property.theVilla.image}
                  alt="Villa Exterior"
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className={`absolute left-8 w-28 h-28 opacity-20 grayscale z-10 ${logoBottom}`}
              >
                <img
                  src={Property.theVilla.logo}
                  alt="Logo Watermark"
                  className="w-full h-full object-contain"
                />
              </div>
            </>
          );
        })()}
      </div>

      {/* 4 */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col pt-5 px-16 relative">
          <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-20 -ml-5">
            {Property.curation.title}
          </h2>

          <div className="relative w-full flex-1">
            <div className="absolute -top-16 mt-4 -right-5 inset-0 flex justify-center pointer-events-none">
                    <img
                      src="https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/3ea0d39f-9e34-4305-7ea0-07304c880a00/public" 
                      alt="timeline"
                      className="opacity-60 w-auto h-[750px] object-contain"
                    />
                  </div>

            <div className="relative z-0 flex flex-col space-y-16">
              {Property.curation.steps?.map((step, idx) => (
                <div
                  key={idx}
                  className={`relative max-w-[285px] ${
                    idx === 0
                      ? "self-start"
                      : idx === 1
                        ? "self-end mr-5"
                        : idx === 2
                          ? "self-end mr-12"
                          : idx === 3
                            ? "self-start"
                            : "self-end mr-5"
                  }`}
                >
                  <h3 className="PlayfairDisplay text-xl text-gray-800 mb-2 leading-tight">
                    {step.heading}
                  </h3>
                  <p className="montserrat text-[13px] text-gray-800 leading-relaxed tracking-wide">
                    {step.description}
                  </p>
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
                {Property.curation.footerWebsite}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* 5 pool */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative">
          <div className="absolute -top-20 left-6 w-[1px] h-[280px] bg-gray-400"></div>

          <div className="flex justify-end items-center  z-10 mt-32">
            <span className="waterfall italic text-7xl text-gray-900">
              {Property.gallery.signature}
            </span>
          </div>

          <div className=" w-full flex flex-col space-y-4 px-0">
            <div className="flex space-x-4 ">
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.gallery.images[0]}
                  alt="Pool view 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-[30%] overflow-hidden">
                <img
                  src={Property.gallery.images[1]}
                  alt="Archway view"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-[68%] aspect-[16/10] overflow-hidden">
              <img
                src={Property.gallery.images[2]}
                alt="Pool view 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="absolute -bottom-44  left-0 w-full flex justify-center items-center space-x-4">
            <div className="w-12 h-[2px] bg-gray-400"></div>
            <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
              <img
                src={Property.gallery.logo}
                alt={Property.gallery.title}
                className="w-8 h-5 brightness-0"
              />
            </div>
            <div className="w-12 h-[2px] bg-gray-400"></div>
          </div>
        </div>
      </div>

      {/* 6 living */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative px-1 pt-10">
          <div
            className="absolute -top-10 right-0 w-[430px] h-[430px] opacity-5 pointer-events-none translate-x-14 -translate-y-14"
            style={{ wordSpacing: "4px" }}
          >
            <img
              src={Property.living.logo}
              alt="Watermark"
              className="w-full h-full object-contain grayscale"
            />
          </div>

          <div className="relative z-10">
            <h1 className="text-3xl italic PlayfairDisplay text-gray-800 leading-tight">
              The
            </h1>
            <h2 className="text-4xl PlayfairDisplay text-gray-800 tracking-widest uppercase mb-8">
              Living
            </h2>

            <div className="montserrat flex flex-col space-y-6 text-gray-800 text-[15px] tracking-widest max-w-[90%]">
              <p>{Property.living.paragraph1}</p>
              <p>{Property.living.paragraph2}</p>
            </div>

            <div className="mt-12 w-full aspect-[4/3] overflow-hidden">
              <img
                src={Property.living.livingImage}
                alt="Living Area"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="absolute -bottom-[83px] left-12 flex gap-6">
            <div className="w-[2px] h-36 bg-gray-400"></div>
            <div className="w-[2px] h-36 bg-gray-400"></div>
          </div>
        </div>
      </div>

      {/* 7 kitchen */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="absolute top-6 right-12 z-20">
            <span className="waterfall italic text-6xl text-gray-900 drop-shadow-sm">
              {Property.kitchenDining.title}
            </span>
          </div>

          <div className="flex flex-col space-y-4 w-full h-full pt-12">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.kitchenDining.images[0]}
                alt="Kitchen Area"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.kitchenDining.images[1]}
                alt="Dining Area"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 8 bedroom */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col px-1 pt-20 relative">
          <div className="mb-8">
            <h1 className="text-3xl PlayfairDisplay italic text-gray-800 leading-tight">
              The
            </h1>
            <h2 className="text-4xl PlayfairDisplay text-gray-800 uppercase mt-2 tracking-wide">
              Bedrooms
            </h2>
          </div>

          <div
            className="montserrat flex flex-col space-y-8 text-gray-800 tracking-widest text-[14.5px] text-justify max-w-[95%] leading-relaxed"
            style={{ wordSpacing: "1px" }}
          >
            <p>{Property.bedrooms.paragraph1}</p>
            <p>{Property.bedrooms.paragraph2}</p>
          </div>

          <div className="mt-10 w-full aspect-[16/11] overflow-hidden">
            <img
              src={Property.bedrooms.bedroomImage}
              alt="Bedroom Interior"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="absolute -bottom-28 left-0 w-full flex justify-center items-center space-x-4">
            <div className="w-12 h-[2px] bg-gray-400"></div>
            <div className="w-9 h-9 rounded-full border border-gray-400 flex items-center justify-center">
              <img
                src={Property.bedrooms.logo}
                alt="Logo"
                className="w-7 h-5 brightness-0 opacity-70"
              />
            </div>
            <div className="w-12 h-[2px] bg-gray-400"></div>
          </div>
        </div>
      </div>

      {/* 9 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pt-10">
            <div className="flex-1 overflow-hidden shadow-sm">
              <img
                src={Property.bedroomGallery.images[0]}
                alt="Bedroom Suite 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden shadow-sm">
              <img
                src={Property.bedroomGallery.images[1]}
                alt="Bedroom Suite 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 10 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pt-10">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery2.images[0]}
                alt="Bedroom Suite 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery2.images[1]}
                alt="Bedroom Suite 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 11 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-5 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pb-10">
            <div className="w-full h-[45%] overflow-hidden">
              <img
                src={Property.bedroomGalleryMixed.images[0]}
                alt="Master Bedroom View"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex space-x-4 w-full h-[45%]">
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed.images[1]}
                  alt="Bedroom Seating"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed.images[2]}
                  alt="Bedroom Detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 12 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-0 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pb-16">
            <div className="w-full h-[45%] overflow-hidden">
              <img
                src={Property.bedroomGalleryMixed2.images[0]}
                alt="Master Bedroom View"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex space-x-4 w-full h-[45%]">
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed2.images[1]}
                  alt="Bedroom Seating"
                  className="w-full h-[25vh] object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed2.images[2]}
                  alt="Bedroom Detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 13 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-5 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pb-16">
            <div className="w-full h-[45%] overflow-hidden">
              <img
                src={Property.bedroomGalleryMixed3.images[0]}
                alt="Master Bedroom View"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex space-x-4 w-full h-[45%]">
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed3.images[1]}
                  alt="Bedroom Seating"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed3.images[2]}
                  alt="Bedroom Detail"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 14 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pt-10">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery3.images[0]}
                alt="Bedroom Suite 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery3.images[1]}
                alt="Bedroom Suite 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 15 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="absolute top-0 left-6 z-20 flex items-center w-full">
            <span className="waterfall italic text-7xl text-gray-800 pr-6">
              {Property.commonAreas.title}
            </span>
            <div className="flex-1 h-[1px] bg-gray-400 -mr-6"></div>
          </div>

          <div className="absolute top-24 left-10 w-[1px] h-[100vh] bg-gray-400"></div>

          <div className="flex flex-col space-y-4 w-full h-full pt-28 pl-16">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.commonAreas.images[0]}
                alt="Common Area Overview"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.commonAreas.images[1]}
                alt="Lounge and Staircase"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 16 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-5 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pt-10">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery4.images[0]}
                alt="Bedroom Suite 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery4.images[1]}
                alt="Bedroom Suite 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 17 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pt-10">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery5.images[0]}
                alt="Bedroom Suite 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery5.images[1]}
                alt="Bedroom Suite 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 18 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-5 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pb-16">
            <div className="w-full h-[45%] overflow-hidden">
              <img
                src={Property.bedroomGalleryMixed4.images[0]}
                alt="Master Bedroom View"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex space-x-4 w-full h-[45%]">
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed4.images[1]}
                  alt="Bedroom Seating"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden">
                <img
                  src={Property.bedroomGalleryMixed4.images[2]}
                  alt="Bedroom Detail"
                  className="w-full h-[25vh] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 19 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pt-10">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery6.images[0]}
                alt="Bedroom Suite 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery6.images[1]}
                alt="Bedroom Suite 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 20 page */}
      <div className="print-page bg-[#f8f7f6] w-[210mm] min-h-[297mm] p-12 pt-20 flex flex-col items-start shadow-md relative overflow-hidden">
        <div className="w-full h-full flex flex-col relative pt-10 px-1">
          <div className="flex flex-col space-y-4 w-full h-full pt-10">
            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery7.images[0]}
                alt="Bedroom Suite 1"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 overflow-hidden">
              <img
                src={Property.bedroomGallery7.images[1]}
                alt="Bedroom Suite 2"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 21 SERVICES */}
      <div className="print-page w-[210mm] min-h-[297mm] px-1 pt-20 flex flex-col relative bg-[#f8f7f6] shadow-md">
        <div className="mb-12 max-w-[92%] ml-5">
          <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-6">
            {Property.services.section1.title}
          </h2>
          <p
            className="text-gray-800 montserrat text-[14px] tracking-widest text-justify mb-10"
            style={{ wordSpacing: "1px" }}
          >
            {Property.services.section1.description}
          </p>

          <div
            className="relative w-full h-44 flex flex-col items-center justify-center overflow-hidden rounded-sm bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/6bbede15-8c21-42b1-d91c-cc2fde9f4a00/public')",
            }}
          >
            <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>
            <h3 className="relative z-10 text-2xl font-extrabold text-gray-800 mb-2">
              {Property.services.section1.bannerText}
            </h3>
            <a
              href="https://drive.google.com/file/d/1jOhgd_mzOigpKwZ9ZCWaVt_iyguQlFKa/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="relative z-10 bg-black text-white text-[9px] tracking-widest px-6 py-2 uppercase">
                Click Here
              </button>
            </a>
          </div>
        </div>

        <div className="max-w-[92%] ml-5">
          <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-10 mt-10">
            {Property.services.section2.title}
          </h2>
          <p
            className="text-gray-800 montserrat text-[14px] tracking-widest text-justify mb-8"
            style={{ wordSpacing: "1px" }}
          >
            {Property.services.section2.description}
          </p>

          <div
            className="relative w-full h-44 flex flex-col items-center justify-center overflow-hidden rounded-sm bg-cover bg-top"
            style={{
              backgroundImage:
                "url('https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/6bbede15-8c21-42b1-d91c-cc2fde9f4a00/public')",
            }}
          >
            <div className="absolute inset-0 bg-[#d4dccf] opacity-90"></div>
            <h3 className="relative z-10 text-2xl font-extrabold text-gray-800 mb-2">
              {Property.services.section2.bannerText}
            </h3>
            <a
              href="https://drive.google.com/file/d/1jOhgd_mzOigpKwZ9ZCWaVt_iyguQlFKa/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="relative z-10 bg-black text-white text-[9px] tracking-widest px-6 py-2 uppercase">
                Click Here
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* 22 ABOUT ZORBA */}
      <div className="print-page w-[210mm] min-h-[297mm] relative flex flex-col pt-10 px-1 overflow-hidden bg-[#f8f7f6] shadow-md">
        <div className="absolute top-10 right-12 z-20 flex items-center justify-end w-full">
          <div className="flex-1 h-[1px] bg-gray-400 ml-0"></div>

          <span className="waterfall italic text-7xl text-gray-800 pl-6">
            {Property.aboutZorba.title || "About"}
          </span>
        </div>

        <div className="absolute top-32 bottom-0 right-12 w-[1px] bg-gray-400"></div>

        <div className="flex flex-col justify-center h-full max-w-[95%] pr-16 pl-8 pt-[40vh]">
          <h2 className="text-4xl PlayfairDisplay text-gray-800 mb-8 leading-tight">
            {Property.aboutZorba.heading}
          </h2>

          <div
            className="montserrat flex flex-col space-y-8 text-gray-800 text-[15px] tracking-widest text-justify"
            style={{ wordSpacing: "1px" }}
          >
            <p>{Property.aboutZorba.paragraph1}</p>
            <p>{Property.aboutZorba.paragraph2}</p>
            <p>{Property.aboutZorba.paragraph3}</p>
          </div>
        </div>
      </div>

      {/* 23 BACK COVER */}
      <div className="print-page w-[210mm] min-h-[297mm] flex flex-col justify-between items-center py-16 px-1 bg-[#f8f7f6] shadow-md relative">
        <div className="flex flex-col items-center mt-60">
          <img
            src="https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9fc19416-6ee2-42fd-bc5a-4f0b5dc29800/public"
            alt="Logo"
            className="h-44 w-auto object-contain"
          />
        </div>

        <div className="flex flex-col items-center space-y-32">
          <div className="text-center">
            <span className="waterfall text-4xl italic block">
              {Property.backCover.quoteLine1}
            </span>
            <span className="waterfall text-3xl italic block">
              {Property.backCover.quoteLine2}
            </span>
          </div>

          <div className="montserrat flex justify-center items-center space-x-6 text-[12px] text-gray-500 tracking-[0.2em] font-medium">
            <a
              href={`https://zorbastays.com/`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {Property.backCover.contact.website}
            </a>

            <span className="h-3 w-[1px] bg-gray-400"></span>

            <a href={`mailto:info@zorbastays.com`}>
              {Property.backCover.contact.email}
            </a>

            <span className="h-3 w-[1px] bg-gray-400"></span>

            <span>{Property.backCover.contact.phones}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrochurePDF;
