import React from "react";
import crmGif from "../assets/Ncrm.gif"; 
const NCRM = () => {
  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center px-4 py-16">
      <div className="bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-center max-w-6xl w-full p-8 md:p-12">
        
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-2">
            India's Leading CRM
          </h2>
          <h3 className="text-xl md:text-2xl font-semibold text-blue-600 mb-4">
            for Accelerated Business Growth.
          </h3>
          <p className="text-gray-800 font-medium mb-2">
            Get Any CRM Functionality Your Business Needs
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
          Designed for modern business ecosystems, this CRM system integrates sales, support, and marketing functions to eliminate silos, reduce inefficiencies, and drive a data-informed approach to decision-making.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-yellow-500 text-white font-semibold px-6 py-3 rounded-lg hover:bg-yellow-600 transition">
              Contact Our CRM Developer
            </button>
            <button className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition">
              Get a Quote
            </button>
          </div>
        </div>

        {/* Right GIF */}
        <div className="md:w-1/2">
          <img
            src={crmGif}
            alt="CRM Animation"
            className="w-full max-w-md mx-auto object-contain"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default NCRM;
