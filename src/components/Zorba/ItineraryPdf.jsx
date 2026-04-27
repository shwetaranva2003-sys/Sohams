import React from "react";

const ItineraryPdf = () => {
  const ItineraryData = [
    {
      id: 1,
      cover: {
        logo: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/d4289f22-91de-411f-d677-6e92f843ea00/public",
        title: "Explore",
        subtitle: "Rajasthan",
        subtitle2: "with Zorba Stays",
        tagline: "ZORBA STAYS BOUTIQUE HOTELS",
        text: "TRAVEL ITINERARY",
        mainImage:
          "https://images.trvl-media.com/localexpert/44926360/ab90a7ca-298c-4737-9d77-97eceaae7e8c.jpg?impolicy=resizecrop&rw=1005&rh=565",
      },

      overview: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        subtitle: "RAJASTHAN",
        content: [
            "This royal journey through Rajasthan unveils the grandeur, colors, and timeless spirit of India's most majestic state. Beginning in Jaipur, the \"Pink City,\" travelers are immersed in palaces, forts, and vibrant bazaars that echo the glory of Rajput royalty. The adventure continues to Jodhpur, the \"Blue City,\" where the mighty Mehrangarh Fort towers over a sea of indigo homes, and heritage havelis offer glimpses into a regal past. From here, the golden sands of Jaisalmer beckon, with its living fort, carved havelis, and desert nights filled with camel safaris, music, and starlit feasts. The journey culminates in Udaipur, the \"City of Lakes,\" where shimmering waters, marble palaces, and romantic sunsets create an unforgettable finale.",
            "Across nine days, this itinerary balances history, architecture, and cultural immersion with luxurious stays and curated experiences — a royal passage through Rajasthan's forts, deserts, and lakes "
        ],
        },

       Vacation: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        location: "RAJASTHAN",
        title: "Vacation",
        subtitle: "Highlights",
        highlights: [
        {
            label: "HERITAGE",
            img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/106efe41-3109-4be6-6ef9-8b9f62379a00/public", 
        },
        {
            label: "FORTS",
            img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9da7af5d-6e75-4fd7-a17f-f0373515ba00/public", 
        },
        {
            label: "CULTURE",
            img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/23f63c0b-d3c1-4bf7-9d71-86407cf9ca00/public",
        },]
       } ,

        day1: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 01",
        title: "Arrival at",
        subtitle: "Jaipur",
        content: [
            "Arrive in Jaipur, where history breathes through its pink-hued walls. A private chauffeur escorts you to your accommodation - A restored haveli or a palace hotel, echoing tales of royalty. After settling in, begin your exploration at the City Palace, a living royal residence with museums and courtyards steeped in grandeur. Step next to the UNESCO-listed Jantar Mantar, where ancient astronomical instruments still stand as marvels of science. Pause at the world-famous Hawa Mahal, the 'Palace of Winds,' with its honeycombed facade perfect for a picture moment. As dusk descends, wander through the bustling bazaars overflowing with gemstones, textiles, and hand-painted pottery, before ending your evening with a private rooftop dinner accompanied by soft strains of traditional Rajasthani music.",
            "Overnight stay in Jaipur."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/4e39f215-f409-4bf5-b7e5-069dcb188100/public" 
        },

        day2: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 02",
        title: "Amber Fort",
        subtitle: "& Royal Grandeur",
        content: [
            "After a leisurely breakfast, ascend the hilltop Amber Fort, either on a traditional elephant ride or by jeep, to explore its mirrored halls, intricate marble carvings, and gateways like Ganesh Pol. Wander through the glittering Sheesh Mahal and Diwan-i-Aam before continuing to Jaigarh Fort, which offers sweeping views of the Aravalli Hills and houses the world’s largest cannon on wheels. As an optional evening treat, witness the Amber Fort Light & Sound Show - A spectacular narration of valor, love, and heritage.",
            "Overnight stay in Jaipur."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/03b9aefd-7e6c-4798-ac8b-6f3590d12700/public" 
        },

        day3: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 03",
        title: "Gateway to",
        subtitle: "the Thar Desert",
        content: [
            "Post breakfast, set out on a scenic drive to Jodhpur (~6 hours), passing through rustic villages, camel caravans, and turbaned locals that capture the essence of Rajasthan. On arrival, check into a heritage palace or boutique haveli that reflects the city ’s regal charm. In the evening, visit Toorji Ka Jhalra, an 18th-century stepwell beautifully restored and illuminated, and unwind at a rooftop café with views of Jodhpur’s old blue city. Relish an authentic Rajasthani thali dinner with folk music and dance adding to the cultural flavor.",
            "Overnight stay in Jodhpur."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/919428b4-b6ea-4d48-f8ab-08ba12e46100/public" 
        },

        day4: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 04",
        title: "Explore",
        subtitle: "Jodhpur",
        content: [
            "Begin your day at the mighty Mehrangarh Fort, towering over the city, where expansive courtyards and galleries house centuries of artifacts — from weapons to royal cradles and palanquins. Gaze at the iconic blue houses shimmering below from the fort’s ramparts. Next, visit Jaswant Thada, a marble cenotaph radiating tranquility, followed by Umaid Bhawan Palace — a blend of Art Deco splendor and royal history. Those wishing to dive deeper into Jodhpur’s charm may take a walking tour of the old town, exploring spice markets, antique shops, and lanes brushed in indigo hues.",
            "Overnight stay in Jodhpur."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/8c324a90-5ec4-4e4c-752c-9e84f58dd800/public" 
        },

        day5: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 05",
        title: "Jaisalmer",
        subtitle: "Into the Golden Sands",
        content: [
            "After breakfast, journey to Jaisalmer, the Golden City, across desert landscapes (~5.5 hours). As you approach, watch the majestic Jaisalmer Fort rise like a golden mirage from the dunes. Check in to a heritage haveli or a luxurious desert retreat, and later head to Gadisar Lake, where an evening boat ride amidst sandstone temples and archways offers a serene prelude to your desert adventures.",
            "Overnight stay in Jaisalmer."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/8c324a90-5ec4-4e4c-752c-9e84f58dd800/public" 
        },

        day6: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 06",
        title: "Jaisalmer",
        subtitle: "Desert Safari",
        content: [
            "with an exploration of Jaisalmer Fort, a living UNESCO heritage site bustling with palaces, temples, and homes of royal descendants. Marvel at the architectural artistry of Patwon ki Haveli and Nathmal ki Haveli, adorned with elaborate carvings. In the afternoon, set off for the Sam or Khuri Sand Dunes, where a camel safari through golden sands under the setting sun creates an unforgettable spectacle. Conclude the evening with a traditional desert celebration — live Rajasthani music, Kalbelia dance, and a starlit feast of authentic fla vors. Ov ernight sta y at a deser t camp or within the f or t w alls."
        ],
        footerImage: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/cce8ffc1-b2ae-432f-57a3-e0ea7a7f5200/public" 
        },

        day7: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 07",
        title: "Udaipur",
        subtitle: "City of Lakes",
        content: [
            "After an early breakfast, embark on your journey to Udaipur (~8.5 hours) or opt for a domestic flight , transitioning from deser t expanses to shimmering lakes. Upon arrival, check into a lakeside palace hotel or charming haveli overlooking Lake Pichola. As twilight sets in, cruise across the serene waters, passing the fairy-tale Lake Palace and Jag Mandir, with the Aravalli Hills as your backdrop. End the evening with an intimate candlelit dinner on the lakefront.",
            "Overnight stay in Udaipur."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/8386853a-2ac8-45da-d149-1685f2c98c00/public" 
        },

        day8: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 08",
        title: "Explore",
        subtitle: "Udaipur",
        content: [
            "Wake up to Udaipur’s romance and begin your day at the opulent City Palace, a fusion of Rajasthani and Mughal architecture with sprawling courtyards and ornate balconies. Visit the Crystal Gallery and the sacred Jagdish Temple, followed by a stroll in Saheliyon ki Bari, the Garden of the Maidens, with its lotus pools and fountains. Shop for miniature paintings, silver jewelry, and fabrics in the city’s bustling markets before visiting Shilpgram, an artisan’s village celebrating traditional crafts. Spend a tranquil moment by Fatehsagar Lake or indulge in a couple’s spa session. As evening falls, attend the cultural dance and puppet show at Bagore Ki Haveli, soaking in the spirit of Rajasthan.",
            "Overnight stay in Udaipur."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/dad88b3f-66e4-406f-31bf-7b5998ca5b00/public" 
        },

        day9: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY",
        day: "DAY 09",
        title: "Departure",
        content: [
            "After breakfast, bid adieu to the enchanting land of palaces, forts, and deserts. Your chauffeur will escort you to Udaipur Airport, carrying with you indelible memories of Rajasthan’s royal legacy, desert adventures, an timeless beauty."
        ],
        footerImage: "https://imagedelivery.net/1KyJN6DqRSgEbKUMt_Oskw/c276ec0e-9c65-47c5-e9a3-1083ff21ae00/public" 
        },

        stayRecommendations: {
        logo: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        label: "ITINERARY DETAILS",
        title: "Stay Recommendation",
        categories: [
            {
            city: "JAIPUR:",
            hotels: [
                {
                name: "RAMBAGH PALACE",
                type: "5-STAR HOTEL",
                img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/106efe41-3109-4be6-6ef9-8b9f62379a00/public",
                },
                {
                name: "SNEHZY VILLA",
                type: "3BHK PRIVATE POOL VILLA",
                img: "https://images.trvl-media.com/localexpert/44926360/ab90a7ca-298c-4737-9d77-97eceaae7e8c.jpg",
                },
                {
                name: "BAGHEERA HERITAGE VILLA",
                type: "5BHK PRIVATE POOL VILLA",
                img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/23f63c0b-d3c1-4bf7-9d71-86407cf9ca00/public",
                },
            ],
            },
            {
            city: "JODHPUR:",
            hotels: [
                {
                name: "RAAS JODHPUR",
                type: "5-STAR HOTEL",
                img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9da7af5d-6e75-4fd7-a17f-f0373515ba00/public",
                },
                {
                name: "AMARGARH RESORT",
                type: "3-STAR HOTEL",
                img: "https://images.trvl-media.com/localexpert/44926360/ab90a7ca-298c-4737-9d77-97eceaae7e8c.jpg",
                },
                {
                name: "UMAID BHAWAN",
                type: "5-STAR HOTEL",
                img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/106efe41-3109-4be6-6ef9-8b9f62379a00/public",
                },
            ],
            },
        ],

        categories2: [
            {
            city: "JAISALMER:",
            hotels: [
                {
                name: "JAISALMER MARRIOTT RESORT & SPA",
                type: "5-STAR HOTEL",
                img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/106efe41-3109-4be6-6ef9-8b9f62379a00/public",
                },
                {
                name: "BOUTIQUE HELSINKI",
                type: "3-STAR HOTEL",
                img: "https://images.trvl-media.com/localexpert/44926360/ab90a7ca-298c-4737-9d77-97eceaae7e8c.jpg",
                },
            ],
            },
            {
            city: "UDAIPUR:",
            hotels: [
                {
                name: "AALNA VILLA",
                type: "3BHK PRIVATE POOL VILLA",
                img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/9da7af5d-6e75-4fd7-a17f-f0373515ba00/public",
                },
                {
                name: "VILLA RUTISA",
                type: "3BHK PRIVATE POOL VILLA",
                img: "https://images.trvl-media.com/localexpert/44926360/ab90a7ca-298c-4737-9d77-97eceaae7e8c.jpg",
                },
                {
                name: "THE LEELA PALACE UDAIPUR",
                type: "3BHK PRIVATE POOL VILLA",
                img: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/106efe41-3109-4be6-6ef9-8b9f62379a00/public",
                },
            ],
            },
        ],
        },

        aboutUs: {
        logoIcon: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        circularLogo: "./assets/circularLogo.png",
        label: "ABOUT US",
        title: "Our",
        subtitle: "Story",
        content: "Zorba was born from the slow realization that everyone we've assisted or known over the years, have all wanted very different kinds of travel experiences. But even with all the differences, what anchored them together was the singular belief in the human & nature connection, a belief that there can be very few pleasures as universal and as pure as the simple feeling of sand between your toes on a beach or the sensation of walking barefoot on fresh green grass.",
        image: "https://imagedelivery.net/JqAydcRLXyliJTMOjPllJQ/23f63c0b-d3c1-4bf7-9d71-86407cf9ca00/public", 
        },

        philosophy: {
        header: (
        <>
            THIS HAS BECOME OUR ATTEMPT WITH ZORBA STAYS,
            <br />
             TO ASSIST PEOPLE IN HAVING AN HONEST BEAUTIFUL
            <br />
            EXPERIENCE THAT THEY'VE ALWAYS WANTED. 
        </>
        ),  
        mainImage: "https://images.trvl-media.com/localexpert/44926360/ab90a7ca-298c-4737-9d77-97eceaae7e8c.jpg", 
        footerContent: "Zorba Stays is our hope to assist people in exploring the beautiful landscapes of our country, from the warm beaches of Goa to the serene valleys of Uttarakhand and beyond. Whether someone is looking for meditation or a collective celebra-tion-a marriage or a party, we want to invite everyone, as long as they're seeking an honest, beautiful experience. Come explore with us and realize this dream to-gether at Zorba Stays."
        },

        backCover: {
        logoIcon: "https://zorbastays.com/ZORBA_logo_iconGreen.webp",
        quote: "It's all about the journey,",
        quote2: "not the destination.",
        social: "@ZORBASTAYS",
        email: "INFO@ZORBASTAYS.COM",
        phone1: "+ 91 90167 72761",
        phone2: "+ 91 63552 31066"
        },
    },


  ];


  const Itinerary = ItineraryData[0];

  return (
    <div className="bg-[#e5e5e5] min-h-screen flex flex-col items-center py-6 print:bg-white  print:p-0">
      <style
        dangerouslySetInnerHTML={{
          __html: `
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display&family=Montserrat&display=swap');
          @page { size: A4; margin: 0; }
          body { margin: 0; padding: 0; }
          .a4-container { width: 210mm; height: 297mm; background: white; display: block; margin: 0 auto; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
          @media screen { .a4-container { transform: scale(0.98); transform-origin: top center; margin-bottom: 20px; } }
          @media print { .a4-container { transform: scale(1); page-break-after: always; break-after: page; margin: 0; box-shadow: none !important; } }
          .playfair { font-family: 'Playfair Display', serif; }
          .montserrat { font-family: 'Montserrat', sans-serif; }
          @media print {
        .a4-container {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        @media print {
        .a4-container {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            background-color: inherit !important; /* Forces the div to keep its color */
        }
        }    
        }
        }
        `,
        }}
      />

      {/* Page 1 */}
        <div className="a4-container relative overflow-hidden print:shadow-none">
        
        <div className="absolute inset-0 z-0">
            <img
            src={Itinerary.cover.mainImage}
            alt="Background"
            className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 "></div>
        </div>

        <div className="relative z-10 h-full w-full flex flex-col items-center justify-between py-44 px-12 text-white">
            
            <div className="flex justify-center w-full">
            <img 
                src={Itinerary.cover.logo} 
                alt="Logo" 
                className="h-40 object-contain" 
            />
            </div>

            <div className="text-center mb-20 w-full py-12 px-32 text-white">
            <h1 className="playfair italic text-4xl font-light text-left ml-20">
                {Itinerary.cover.title}
            </h1>
            <p className="playfair text-4xl font-light mt-2">
                {Itinerary.cover.subtitle}
            </p>
            <p className="playfair italic text-4xl font-light mt-2 text-right">
                {Itinerary.cover.subtitle2}
            </p>
            </div>

            <div className="text-center absolute bottom-20 text-white">
            <p className="montserrat tracking-[0.3em] text-base mt-2">
                {Itinerary.cover.text}
            </p>
            </div>

        </div>
        </div>

      {/* page 2 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-12 pt-16">
  
        <div className="mb-20 flex items-center gap-4 w-full justify-center">
                <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
                  <img
                    src={Itinerary.overview.logo}
                    alt={Itinerary.overview.title}
                    className='w-8 h-5 brightness-0'
                  />
                </div>
        </div>

        <div className="w-full max-w-2xl flex flex-col">
           
            <span className="text-[12px] tracking-[0.2em] mb-4 uppercase">
            {Itinerary.overview.subtitle}
            </span>

            <h1 className="playfair italic text-[50px] leading-[1.1] mb-16">
            <span className="not-italic block ml-5">About the</span>
            <span className="ml-24 block">Destination</span>
            </h1>

            <div className="flex justify-end">
            <div className="max-w-md">
                {Itinerary.overview.content.map((para, index) => (
                <p
                    key={index}
                    className="montserrat text-[13px] leading-[1.8] mb-8 tracking-wider text-justify"
                >
                    {para}
                </p>
                ))}
            </div>
            </div>
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">2</div>
        </div>

      {/* Page 3  */}
      <div className="a4-container relative overflow-hidden bg-white print:shadow-none font-serif">
        <div className="h-full w-full flex flex-col items-start px-20 py-16 text-[#1a2b3c]">
            
            <div className="mb-20 flex items-center gap-4 w-full justify-center">
                <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
                  <img
                    src="https://zorbastays.com/ZORBA_logo_iconGreen.webp"
                    alt="Logo"
                    className='w-8 h-5 brightness-0'
                  />
                </div>
            </div>

            <div className="mb-16">
            <p className="montserrat tracking-[0.2em] text-[12px] uppercase mb-4">Rajasthan</p>
            <h1 className="text-5xl font-light leading-tight">Vacation</h1>
            <h2 className="text-5xl font-light italic ml-36 -mt-2">Overview</h2>
            </div>

            <div className="ml-40 flex flex-col">

            <div className="relative pl-12 pb-20">  
                
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                01
                </span>

                <h3 className="text-[30px] font-light leading-tight">
                    Arrival
                </h3>
                <p className="text-[10px] tracking-[0.2em] uppercase mt-2">
                Day 1
                </p>
            </div>

            <div className="relative pl-12 pb-20">
                
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                    02
                </span>

                <h3 className="text-[30px] font-light leading-tight">
                Jaipur – Jodhpur
                </h3>
                <p className="text-[10px] tracking-[0.2em] uppercase mt-2">
                Day 2 - Day 4
                </p>
            </div>

            <div className="relative pl-12 pb-20">
                
                <div className="absolute left-0 top-10 h-20 w-[1px] bg-gray-600"></div>

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                    03
                </span>

                <h3 className="text-[30px] font-light leading-tight">
                Jaisalmer – Udaipur
                </h3>
                <p className="text-[10px] tracking-[0.2em] uppercase mt-2">
                Day 5 - Day 8
                </p>
            </div>

            <div className="relative pl-12">

                <span className="absolute -left-[8px] top-3 text-[12px] text-gray-400">
                04
                </span>

                <h3 className="text-[30px] font-light leading-tight">
                Departure
                </h3>
                <p className="text-[10px] tracking-[0.2em] uppercase mt-2">
                    Day 9
                </p>
            </div>

            </div>

            <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">3</div>
        </div>
      </div>

      {/* page 4 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-12 pt-16">
  
        <div className="mb-10 flex items-center gap-4 w-full justify-center">
                <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
                  <img
                    src={Itinerary.Vacation.logo}
                    alt={Itinerary.Vacation.title}
                    className='w-8 h-5 brightness-0'
                  />
                </div>
        </div>

        <div className="mb-12 ml-12">
        <p className="tracking-[0.2em] text-[12px] mb-2 uppercase">
          {Itinerary.Vacation.location}
        </p>
        <h1 className="text-5xl playfair text-slate-800 leading-tight">
          {Itinerary.Vacation.title}
        </h1>
        <h2 className="text-5xl playfair italic text-slate-700 ml-32">
          {Itinerary.Vacation.subtitle}
        </h2>
      </div>

      <div className="flex flex-col gap-8 mt-4 w-full max-w-2xl mx-auto ml-32">
        {Itinerary.Vacation.highlights.map((item, index) => (
          <div key={index} className="flex items-start gap-8">
            
            <div className="w-24 text-right">
              <span className="text-[12px] tracking-[0.3em]">
                {item.label}
              </span>
            </div>
            
            <div className="flex-1 max-w-[450px]">
              <img
                src={item.img}
                alt={item.label}
                className="w-full h-52 object-cover"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">4</div>
      </div>

      {/* page 5 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
    <div className="mb-10 flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
        <img
            src={Itinerary.day1.logo}
            alt="Logo Icon"
            className='w-8 h-5 brightness-0'
        />
        </div>
    </div>

    <div className="w-full mb-10">
        <div className="flex gap-12 mb-6">
        <span className="text-[12px] tracking-[0.2em] uppercase">
            {Itinerary.day1.label}
        </span>
        <span className="text-[12px] tracking-[0.2em] uppercase">
            {Itinerary.day1.day}
        </span>
        </div>

        <div className="ml-24">
        <h1 className="playfair text-6xl leading-tight">
            {Itinerary.day1.title}
        </h1>
        <h2 className="playfair italic text-6xl ml-40 -mt-2">
            {Itinerary.day1.subtitle}
        </h2>
        </div>
    </div>

    <div className="w-full flex flex-col items-start mb-5">
        <div className="max-w-[700px]">
        {Itinerary.day1.content.map((text, index) => (
            <p 
            key={index} 
            className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
            >
            {text}
            </p>
        ))}
        </div>
    </div>

    <div className="w-full h-[370px] -ml-16">
        <img 
        src={Itinerary.day1.footerImage} 
        alt="Jaipur Landscape" 
        className="w-full h-full object-cover"
        />
    </div>

    <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
        5
    </div>
      </div>

      {/* page 6 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day2.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day2.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day2.day}
            </span>
            </div>

            <div className="ml-24">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day2.title}
            </h1>
            <h2 className="playfair italic text-5xl ml-40 -mt-2">
                {Itinerary.day2.subtitle}
            </h2>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-10">
            <div className="max-w-[700px]">
            {Itinerary.day2.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day2.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            6
        </div>
      </div>

      {/* page 7 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day3.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day3.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day3.day}
            </span>
            </div>

            <div className="ml-24">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day3.title}
            </h1>
            <h2 className="playfair italic text-5xl ml-40 -mt-2">
                {Itinerary.day3.subtitle}
            </h2>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-10">
            <div className="max-w-[700px]">
            {Itinerary.day3.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day3.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            7
        </div>
      </div>

      {/* page 8 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day4.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day4.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day4.day}
            </span>
            </div>

            <div className="ml-24">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day4.title}
            </h1>
            <h2 className="playfair italic text-5xl ml-28 -mt-2">
                {Itinerary.day4.subtitle}
            </h2>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-10">
            <div className="max-w-[700px]">
            {Itinerary.day4.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day4.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            8
        </div>
      </div>

      {/* page 9 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day5.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day5.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day5.day}
            </span>
            </div>

            <div className="ml-24">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day5.title}
            </h1>
            <h2 className="playfair italic text-4xl ml-28 -mt-2">
                {Itinerary.day5.subtitle}
            </h2>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-10">
            <div className="max-w-[700px]">
            {Itinerary.day5.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day5.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            9
        </div>
      </div>

      {/* page 10 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day6.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day6.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day6.day}
            </span>
            </div>

            <div className="ml-24">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day6.title}
            </h1>
            <h2 className="playfair italic text-5xl ml-28 -mt-2">
                {Itinerary.day6.subtitle}
            </h2>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-10">
            <div className="max-w-[700px]">
            {Itinerary.day6.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day6.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            10
        </div>
      </div>

      {/* page 11 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day7.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day7.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day7.day}
            </span>
            </div>

            <div className="ml-24">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day7.title}
            </h1>
            <h2 className="playfair italic text-5xl ml-28 -mt-2">
                {Itinerary.day7.subtitle}
            </h2>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-10">
            <div className="max-w-[700px]">
            {Itinerary.day7.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day7.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            11
        </div>
      </div>

      {/* page 12 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day8.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day8.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day8.day}
            </span>
            </div>

            <div className="ml-24">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day8.title}
            </h1>
            <h2 className="playfair italic text-5xl ml-28 -mt-2">
                {Itinerary.day8.subtitle}
            </h2>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-10">
            <div className="max-w-[700px]">
            {Itinerary.day8.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day8.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            12
        </div>
      </div>

      {/* page 13 */}
      <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
    
        <div className="mb-10 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.day9.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-10">
            <div className="flex gap-12 mb-6">
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day9.label}
            </span>
            <span className="text-[12px] tracking-[0.2em] uppercase">
                {Itinerary.day9.day}
            </span>
            </div>

            <div className="ml-24 mb-28">
            <h1 className="playfair text-5xl leading-tight">
                {Itinerary.day9.title}
            </h1>
            </div>
        </div>

        <div className="w-full flex flex-col items-start mb-40">
            <div className="max-w-[700px]">
            {Itinerary.day9.content.map((text, index) => (
                <p 
                key={index} 
                className="montserrat text-[13px] leading-[1.8] mb-6 text-left tracking-widest"
                >
                {text}
                </p>
            ))}
            </div>
        </div>

        <div className="w-full h-[400px] -ml-16">
            <img 
            src={Itinerary.day9.footerImage} 
            alt="Jaipur Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            13
        </div>
      </div>

      {/* Page 14 */}
        <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
        
        <div className="mb-14 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.stayRecommendations.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-12">
            <span className="montserrat text-[12px] tracking-[0.2em] uppercase block mb-4 ml-2">
            {Itinerary.stayRecommendations.label}
            </span>
            <h1 className="playfair text-5xl leading-tight ml-4">
            {Itinerary.stayRecommendations.title}
            </h1>
        </div>

        <div className="w-full flex flex-col gap-14">
            {Itinerary.stayRecommendations.categories.map((category, catIndex) => (
            <div key={catIndex} className="w-full">
                <h3 className="montserrat text-[13px] tracking-[0.1em] font-bold mb-6 ml-2 uppercase">
                {category.city}
                </h3>
                
                <div className="grid grid-cols-3 gap-6">
                {category.hotels.map((hotel, hotelIndex) => (
                    <div key={hotelIndex} className="flex flex-col">
                    <div className="h-60 w-full overflow-hidden mb-4">
                        <img 
                        src={hotel.img} 
                        alt={hotel.name}
                        className="w-full h-full object-cover" 
                        />
                    </div>
                    <h4 className="montserrat text-[12px] font-bold tracking-wider leading-tight uppercase">
                        {hotel.name}
                    </h4>
                    <p className="montserrat text-[10px] tracking-widest mt-1 uppercase">
                        {hotel.type}
                    </p>
                    </div>
                ))}
                </div>
            </div>
            ))}
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            14
        </div>
        </div>

       {/* page 15 */}
        <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-16 pt-16">
        
        <div className="mb-14 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.stayRecommendations.logo}
                alt="Logo Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="w-full mb-12">
            <span className="montserrat text-[12px] tracking-[0.2em] uppercase block mb-4 ml-2">
            {Itinerary.stayRecommendations.label}
            </span>
            <h1 className="playfair text-5xl leading-tight ml-4">
            {Itinerary.stayRecommendations.title}
            </h1>
        </div>

        <div className="w-full flex flex-col gap-14">
            {Itinerary.stayRecommendations.categories2.map((category, catIndex) => (
            <div key={catIndex} className="w-full">
                <h3 className="montserrat text-[13px] tracking-[0.1em] font-bold mb-6 ml-2 uppercase">
                {category.city}
                </h3>
                
                <div className="grid grid-cols-3 gap-6">
                {category.hotels.map((hotel, hotelIndex) => (
                    <div key={hotelIndex} className="flex flex-col">
                    <div className="h-60 w-full overflow-hidden mb-4">
                        <img 
                        src={hotel.img} 
                        alt={hotel.name}
                        className="w-full h-full object-cover" 
                        />
                    </div>
                    <h4 className="montserrat text-[12px] font-bold tracking-wider leading-tight uppercase">
                        {hotel.name}
                    </h4>
                    <p className="montserrat text-[10px] tracking-widest mt-1 uppercase">
                        {hotel.type}
                    </p>
                    </div>
                ))}
                </div>
            </div>
            ))}
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            15
        </div>
        </div>

        {/* page 16 */}
        <div className="a4-container bg-white relative overflow-hidden flex flex-col px-16 pt-16">
        
        <div className="flex justify-center mb-4">
            <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center">
            <img
                src={Itinerary.aboutUs.logoIcon}
                alt="Icon"
                className='w-8 h-5 brightness-0'
            />
            </div>
        </div>

        <div className="absolute top-5 right-0 w-[200px] h-[200px]">
            <img 
            src={Itinerary.aboutUs.circularLogo} 
            alt="Zorba Celebrate Life" 
            className="w-full h-full object-contain"
            />
        </div>

        <div className="mt-20 mb-16">
            <span className="text-[12px] tracking-[0.2em] uppercase block mb-6">
            {Itinerary.aboutUs.label}
            </span>
            <h1 className="playfair text-5xl flex items-baseline gap-3">
            <span>{Itinerary.aboutUs.title}</span>
            <span className="italic font-light">{Itinerary.aboutUs.subtitle}</span>
            </h1>
        </div>

        <div className="flex flex-col items-end w-full pr-4 mt-28">
            <div className="max-w-[480px]">
            <p className="montserrat text-[14px] leading-[1.8] mb-10 text-justify tracking-wide">
                {Itinerary.aboutUs.content}
            </p>
            
            <div className="w-full h-80 overflow-hidden">
                <img 
                    src={Itinerary.aboutUs.image} 
                    alt="Walking on grass" 
                    className="w-full h-full object-cover"
                />
            </div>
            </div>
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            16
        </div>
        </div>

        {/* page 17 */}
        <div className="a4-container bg-white relative overflow-hidden flex flex-col items-center px-20 pt-28">
        
        <div className="w-full mb-20 px-5">
            <p className="montserrat text-[13px] leading-[1.8] tracking-[0.15em] text-left uppercase">
            {Itinerary.philosophy.header}
            </p>
        </div>

        <div className="w-full h-[500px] mb-16 px-4">
            <img 
            src={Itinerary.philosophy.mainImage} 
            alt="Landscape" 
            className="w-full h-full object-cover"
            />
        </div>

        <div className="w-full px-4">
            <p className="montserrat text-[14px] leading-[1.8] text-slate-700 text-justify tracking-wide">
            {Itinerary.philosophy.footerContent}
            </p>
        </div>

        <div className="absolute bottom-10 left-0 text-[10px] flex items-center w-full justify-center">
            17
        </div>
        </div>

        {/* page 18 */}
       <div className="a4-container relative overflow-hidden text-white"
        style={{ backgroundColor: '#1a2421' }}
        >

        <div className="absolute inset-0 flex flex-col mb-28 items-center justify-center text-center px-10">
            
            <img 
            src={Itinerary.backCover.logoIcon}
            alt="logo"
            className="w-28 mb-20 brightness-0 invert"
            />

            <h2 className="playfair text-4xl leading-[1.6] tracking-wider mb-5">
            <span className="mr-20">{Itinerary.backCover.quote}</span>    
            <br />
            <span className="ml-60">{Itinerary.backCover.quote2}</span>
            </h2>
        </div>

        <div className="absolute bottom-10 left-0 w-full px-16 flex justify-between text-[10px] tracking-[0.25em] uppercase montserrat">
            
            <div className="flex flex-col gap-2">
            <a href="https://zorbastays.com/" target="_blank" rel="noopener noreferrer"><span>{Itinerary.backCover.social}</span></a>
            <a href="mailto:info@zorbastays.com"><span>{Itinerary.backCover.email}</span></a>
            </div>

            <div className="flex flex-col gap-2 text-right">
            <span>{Itinerary.backCover.phone1}</span>
            <span>{Itinerary.backCover.phone2}</span>
            </div>

        </div>

        </div>
    </div>
  );
};

export default ItineraryPdf;
