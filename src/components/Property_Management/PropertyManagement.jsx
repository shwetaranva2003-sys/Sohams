// src/VillaLandingPage.jsx
import React from "react";

export default function VillaLandingPage() {
  return (
    <div className="bg-[#f7f7f7] min-h-screen font-sans">
      {/* Header */}
      <div className="max-w-5xl mx-auto pt-8 px-4">
        <h2 className="text-gray-700 text-lg font-semibold mb-2">
          PROPERTY SERVICES
        </h2>
        <p className="text-2xl font-bold mb-6">
          At Soham Villas, we treat your property as our own, ensuring it remains in good condition while offering it as luxurious
        </p>
        <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6">
          {/* Form Card */}
          <div className="bg-white rounded-xl shadow-lg p-6 w-full md:w-1/3 z-10">
            <h3 className="font-bold text-lg mb-2">NEED HELP?</h3>
            <p className="text-gray-500 text-sm mb-4">
              Enter your contact number, and we’ll call you back.
            </p>
            <form className="flex flex-col gap-3">
              <input className="border rounded px-3 py-2" placeholder="Name" />
              <input className="border rounded px-3 py-2" placeholder="Email" />
              <input className="border rounded px-3 py-2" placeholder="Phone Number" />
              <button className="bg-[#1a2a3a] text-white rounded py-2 mt-2 hover:bg-[#24364a]">
                Submit
              </button>
            </form>
          </div>
          {/* Villa Image */}
          <div className="w-full md:w-2/3">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
              alt="Villa"
              className="rounded-xl w-full h-64 object-cover"
            />
          </div>
        </div>
        {/* Stats */}
        <div className="flex justify-center gap-8 mt-8">
          <div className="text-center">
            <div className="text-2xl font-bold">8</div>
            <div className="text-gray-500">VILLAS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">37</div>
            <div className="text-gray-500">APARTMENTS</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">1000+</div>
            <div className="text-gray-500">ROOM BOOKINGS</div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div className="max-w-4xl mx-auto mt-16 px-4 text-center">
        <p className="text-lg font-semibold mb-6">
          Entrust your villa to Soham’s expert property management team to enjoy complete peace of mind while maximizing the potential of your investment.
        </p>
        <div className="relative flex justify-center items-center h-64">
          {/* Decorative Plant */}
          <img
            src="https://pngimg.com/uploads/leaf/leaf_PNG36817.png"
            alt="Plant"
            className="absolute left-0 top-10 w-32 opacity-60 hidden md:block"
          />
          {/* Circles */}
          <div className="relative flex-1 flex justify-center items-center">
            {/* Center Circle */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-2 border-gray-300 rounded-full flex items-center justify-center">
              <span className="text-gray-700 font-semibold">BENEFITS INCLUDED</span>
            </div>
            {/* Surrounding Circles */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-28 h-28 border border-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-500 text-sm">Accounting</span>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-28 h-28 border border-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-500 text-sm">Developer</span>
            </div>
            <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-28 h-28 border border-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-500 text-sm">Legal</span>
            </div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-28 h-28 border border-gray-200 rounded-full flex items-center justify-center">
              <span className="text-gray-500 text-sm">Maintenance</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-20 relative">
        {/* Wavy background */}
        <div className="absolute top-0 left-0 w-full h-32 bg-[#a89c8e] rounded-t-[50px] -z-10"></div>
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row gap-6 pt-16 pb-10">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md p-6 flex-1">
            <div className="mb-3">
              {/* Replace with icon */}
              <span className="inline-block w-8 h-8 bg-[#a89c8e] rounded-full"></span>
            </div>
            <h4 className="font-bold mb-2">Expertise You Can Trust</h4>
            <p className="text-gray-500 text-sm">
              Our team ensures your property is well-maintained and managed for maximum returns.
            </p>
          </div>
          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md p-6 flex-1">
            <div className="mb-3">
              <span className="inline-block w-8 h-8 bg-[#a89c8e] rounded-full"></span>
            </div>
            <h4 className="font-bold mb-2">Planned Campaigns</h4>
            <p className="text-gray-500 text-sm">
              We create marketing strategies to keep your property booked throughout the year.
            </p>
          </div>
          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md p-6 flex-1">
            <div className="mb-3">
              <span className="inline-block w-8 h-8 bg-[#a89c8e] rounded-full"></span>
            </div>
            <h4 className="font-bold mb-2">Value Enhancement</h4>
            <p className="text-gray-500 text-sm">
              We help you enhance the value of your property with regular upgrades and services.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}