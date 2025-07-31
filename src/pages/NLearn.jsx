import React from 'react';
import nlearnImage from '../assets/nlearn.gif'; 

const NLearn = () => {
  return (
    <div className="w-full bg-gray-900 py-12 px-6 md:px-16">
      <div className="bg-[#ffffff] rounded-xl shadow-xl flex flex-col md:flex-row items-center justify-between p-8">
        {/* Left Side: Text */}
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-700">
            Find your Growth
          </h2>
          <h3 className="text-xl font-semibold text-gray-700">
            Empower Knowledge.
          </h3>
          <p className="text-gray-600 text-md leading-relaxed">
            Ready to elevate your skills and career? IT Learning Pathways blend innovation with practical learning to empower individuals and teams. Discover how our personalized training can help you grow, lead, and succeed in today’s digital world.
          </p>
        </div>

        {/* Right Side: Image */}
        <div className="md:w-1/2 mt-6 md:mt-0 flex justify-center">
          <img
            src={nlearnImage}
            alt="NLearn Banner"
            className="max-w-sm w-[90%] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default NLearn;
