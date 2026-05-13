import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HouseOfBasho from "./components/Soham/HouseOfBasho";
import VillaCelebration from "./components/Soham/VillaCelebration";
import VillaSerenity from "./components/Soham/VillaSerenity";
import VillaArcadia from "./components/Soham/VillaArcadia";
import VillaLuxo from "./components/Soham/VillaLuxo";
import AquaGrandiosa201 from "./components/Soham/AquaGrandiosa201";
import VillaVeraG7 from "./components/Soham/VillaVeraG7";


import GuestBlogging from "./components/Guest_Blogging/GuestBlogging";
import Blog20 from "./components/Blog/Blog20";
import Blog19 from "./components/Blog/Blog19";
import Blog21 from "./components/Blog/Blog21";
import BlogElementor from "./components/Zorba/BlogElementor";
import BlogElementor1 from "./components/Zorba/BlogElementor1";
import BlogLayout1 from "./components/Blog1/BlogLayout1";
import BlogLayout2 from "./components/Blog1/BlogLayout2";
import BlogLayout3 from "./components/Blog1/BlogLayout3";
import BlogPopup from "./components/Blog1/BlogPopup";
import QuickBrochure from "./components/Zorba/QuickBrochure";
// import BrochureElementor from "./components/Zorba/BrochureElementor";
import Property from "./components/Zorba/Property";
import HotelBrochurePdf from "./components/Zorba/HotelBrochurePdf";
import HotelBrochureElementor from "./components/Zorba/HotelBrochureElementor";
import ItineraryPdf from "./components/Zorba/ItineraryPdf";
import ItineraryPdfElementor from "./components/Zorba/ItineraryPdfElementor";
// import BrochureElementor from "./components/Updated brochure/BrochureElementor";
import BrochureElementor from "./components/ZorbaBrochure/BrochureElementor";
import BrochurePDF from "./components/Brochure updated/BrochurePDF";

//soham web-
import HomePage from "./components/HomePage/HomePage";
import Testimonials from "./components/Footer/Testimonials";
import ConciergeServices from "./components/Concierge Services/ConciergeServices";
import Apartments from "./components/Properties/Apartments";
import Villa from "./components/Properties/Villa";
import VillaInBaga from "./components/Luxury Villas in Baga/VillaInBaga";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function App() { 
  return (
    <div>
      <Router>
        <Routes>
          {/* soham web- */}
          <Route path="/" element={<HomePage />} />
          <Route path="/Testimonials" element={<Testimonials />} />
          <Route path="/ConciergeServices" element={<ConciergeServices />} />
          <Route path="/Apartments" element={<Apartments />} />
          <Route path="/villa" element={<Villa />} />
          <Route path="/VillaInBaga" element={<VillaInBaga />} />




          {/* soham */}
          <Route path="/house-of-basho" element={<HouseOfBasho />} />
          <Route path="/villa-celebration" element={<VillaCelebration />} />
          <Route path="/villa-serenity" element={<VillaSerenity />} />
          <Route path="/villa-arcadia" element={<VillaArcadia />} />
          <Route path="/villa-luxo" element={<VillaLuxo />} />
          <Route path="/aqua-grandiosa-201" element={<AquaGrandiosa201 />} />
          <Route path="/villa-vera-G7" element={<VillaVeraG7 />} />


          <Route path="/guest-blogging" element={<GuestBlogging />} />
          <Route path="/blog20" element={<Blog20 />} />
          <Route path="/blog19" element={<Blog19 />} />
          <Route path="/blog21" element={<Blog21 />} />
          <Route path="/BlogLayout1" element={<BlogLayout1 />} />
          <Route path="/BlogLayout2" element={<BlogLayout2 />} />
          <Route path="/BlogLayout3" element={<BlogLayout3 />} />
          <Route path="/BlogPopup" element={<BlogPopup />} />
          <Route path="/BlogElementor" element={<BlogElementor />} />
          <Route path="/BlogElementor1" element={<BlogElementor1 />} />
          <Route path="/QuickBrochure" element={<QuickBrochure />} />
          <Route path="/BrochureElementor" element={<BrochureElementor />} />
          <Route path="/BrochurePDF" element={<BrochurePDF />} />
          <Route path="/Property" element={<Property />} />
          <Route path="/HotelBrochurePdf" element={<HotelBrochurePdf />} />
          <Route path="/HotelBrochureElementor" element={<HotelBrochureElementor />} />
          <Route path="/ItineraryPdf" element={<ItineraryPdf />} />
          <Route path="/ItineraryPdfElementor" element={<ItineraryPdfElementor />} />

        </Routes>
      </Router> 
    </div>
  );
}

export default App;
