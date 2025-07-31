import React from 'react';
import { Link } from 'react-router-dom';
import siteGif from '../assets/Nsites.gif'; 
import editorGif from '../assets/editor.gif'; 
import nsites1 from '../assets/nsites1.gif';
import show from '../assets/show.gif';
const NSites = () => {
  return (
    <div className="bg-gray-900 min-h-screen pt-12 pb-20 px-4 md:px-10">
      {/* Hero Section */}
      <div className="bg-[#f1f1f1] shadow-lg rounded-xl p-6 md:p-12 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto">
        <div className="md:w-1/2 space-y-5">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800">
            India’s Leading Website Builder
          </h2>
          <h3 className="text-2xl font-semibold text-blue-600">
            for Scalable and Beautiful Online Presence
          </h3>
          <p className="text-gray-600 font-semibold">
            Empower your brand with stunning, fast, and SEO-optimized websites.
          </p>
          <p className="text-gray-500">
            NSites allows businesses to create modern, responsive websites effortlessly using drag-and-drop tools, pre-built sections, and smart editing features.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link to="/contact">
              <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-md font-semibold">
                Contact Website Expert
              </button>
            </Link>
            <Link to="/get-quote">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-semibold">
                Get a Quote
              </button>
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0">
          <img src={siteGif} alt="NSites Hero GIF" className="w-full h-150% rounded-xl shadow-md" />
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-bold text-white">
          Designed for Success in <span className="text-yellow-600">Every Way</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-purple-700 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4">Pick, Position, Generate</h3>
            <p className="mb-4 text-purple-100">
              Add elements like text, images, videos, maps, and tables to your site using intuitive drag-and-drop tools.
            </p>
            <img src={nsites1} alt="Drag Drop GIF" className="w-full rounded-lg" />
          </div>

          <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-4">Designed with Precision</h3>
            <p className="mb-4 text-blue-100">
              Maintain brand consistency with pre-set styles and easy-to-edit CSS. Create custom looks your audience loves.
            </p>
            <img src={editorGif} alt="Editor GIF" className="w-full rounded-lg" />
          </div>
        </div>
      </div>

      {/* Final Section */}
      <div className="max-w-6xl mx-auto mt-20 flex flex-col md:flex-row bg-[#122850] text-white rounded-xl overflow-hidden shadow-xl">
        <div className="md:w-1/2 p-8 space-y-4">
          <h2 className="text-3xl font-bold">WE MAKE FOR YOU</h2>
          <h3 className="text-xl font-semibold">Scalable and Impactful Digital Solutions</h3>
          <p className="text-gray-200">
            First impressions are everything. A professional, well-designed site gives off trust and confidence that turns visitors into customers.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src={show} 
            alt="Website Showcase"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default NSites;
