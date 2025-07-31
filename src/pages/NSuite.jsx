import React from 'react';
import gifImage from '../assets/Nsuite.gif'; 

const NSuite = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="bg-gray-900 py-12 px-6 md:px-16">
        <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row items-center justify-between p-8">
          {/* Text */}
          <div className="md:w-1/2 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-blue-800 leading-tight">
              India's Leading Business <br /> Office Suite
            </h1>
            <h2 className="text-2xl font-semibold text-blue-700">
              for Accelerated Business Growth.
            </h2>
            <p className="text-gray-800 font-semibold">
              Get Any Business Office Suite Functionality Your Business Needs
            </p>
            <p className="text-gray-600 text-md leading-relaxed">
              Navik Business Suite is an all-in-one solution that streamlines key business
              operations. With integrated tools for meeting management, data handling,
              inventory tracking, expense oversight, and workflow automation, it helps businesses
              enhance productivity and operate more efficiently. Easy to use yet powerful,
              it’s the ideal choice for organizations seeking seamless management of their operations.
            </p>
            <button className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition">
              Get a Quote
            </button>
          </div>

          {/* GIF Image */}
          <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center">
            <img src={gifImage} alt="NSuite demo gif" className="w-[90%] max-w-md" />
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="bg-amber-50 py-16 px-6 md:px-20 text-center">
        <h2 className="text-4xl font-extrabold mb-4">
          Why Choose <span className="text-rose-600">OUR</span> Business Suite?
        </h2>
        <h3 className="text-2xl font-semibold mb-6">
          The Ultimate Solution for All of your Work.
        </h3>
        <p className="text-gray-700 max-w-4xl mx-auto mb-12">

A robust enterprise suite engineered for modern businesses, integrating intelligent tools for operational control across meetings, data, inventory, financials, and workflows. Its user-centric interface empowers teams to drive productivity and compliance while supporting scalable, cross-departmental efficiency. Ideal for organizations prioritizing strategic agility and performance optimization.
        </p>

        {/* Arched Features */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          {/* Feature 1 */}
          <div className="w-64 h-64 bg-purple-300 rounded-t-full rounded-b-md flex flex-col items-center justify-center shadow-lg p-4">
            <h4 className="text-3xl font-bold mb-2">37%</h4>
            <p className="text-md font-medium text-gray-800">Increased Productivity</p>
          </div>

          {/* Feature 2 */}
          <div className="w-64 h-64 bg-blue-300 rounded-t-full rounded-b-md flex flex-col items-center justify-center shadow-lg p-4">
            <h4 className="text-3xl font-bold mb-2">80%</h4>
            <p className="text-md font-medium text-gray-800">Faster Implementation</p>
          </div>

          {/* Feature 3 */}
          <div className="w-64 h-64 bg-orange-300 rounded-t-full rounded-b-md flex flex-col items-center justify-center shadow-lg p-4 relative overflow-hidden">
            <h4 className="text-3xl font-bold mb-2">70%</h4>
            <p className="text-md font-medium text-gray-800">Saved on Licensing Fees</p>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default NSuite;
