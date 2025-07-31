import React from 'react';
import { useNavigate } from 'react-router-dom';
import us from '../assets/us.gif'; // Adjust path as needed

const AboutHighlight = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/about');
  };

  return (
    <section className="relative bg-[#0b1c4e] text-white py-16 px-6 md:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        <h2 className="text-3xl md:text-5xl font-semibold leading-snug mb-10">
          Made in India. <br /> Trusted Around the Globe.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-0 mb-12">
          <div>
            <h3 className="text-2xl font-bold">100M+</h3>
            <p className="text-sm opacity-90">Users Globally</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">500+</h3>
            <p className="text-sm opacity-90">Employees Worldwide</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">75+</h3>
            <p className="text-sm opacity-90">Products</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">180+</h3>
            <p className="text-sm opacity-90">Countries Served</p>
          </div>
        </div>

        <button
          onClick={handleNavigate}
          className="bg-white text-[#143D8D] font-semibold px-6 py-3 rounded shadow hover:bg-gray-100 transition"
        >
          MORE ABOUT <span className="font-bold">US</span>
        </button>
      </div>

      <img
        src={us}
        alt="Tiger Illustration"
        className="absolute bottom-20 right-0 w-64 md:w-80 lg:w-[400px] opacity-80 pointer-events-none"
      />
    </section>
  );
};

export default AboutHighlight;
