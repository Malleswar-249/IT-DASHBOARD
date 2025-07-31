import React from "react";

const ConsultForm = () => {
  return (
    <div className="min-h-screen bg-[#e9dbc5] flex items-center justify-center px-4">
      <form className="bg-[#ffffff] rounded-lg shadow-lg p-8 w-full max-w-2xl space-y-4">
        <h2 className="text-2xl font-semibold text-[#5a3d2b] mb-4">Demo Request Form</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[#5a3d2b] mb-1">First Name</label>
            <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none" placeholder="First" />
          </div>
          <div>
            <label className="block text-[#5a3d2b] mb-1">Last Name</label>
            <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none" placeholder="Last" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[#5a3d2b] mb-1">Email</label>
            <input type="email" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none" />
          </div>
          <div>
            <label className="block text-[#5a3d2b] mb-1">Phone</label>
            <input type="tel" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none" placeholder="### ### ####" />
          </div>
        </div>

        <div>
          <label className="block text-[#5a3d2b] mb-1">Location</label>
          <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none" />
        </div>

        <div>
          <label className="block text-[#5a3d2b] mb-1">Number of Agents</label>
          <input type="number" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none" />
        </div>

        <div>
          <label className="block text-[#5a3d2b] mb-1">Additional Comments</label>
          <textarea className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none" rows="3" />
        </div>

        <div className="text-center">
          <button 
          onClick={()=>{
            alert('DEMO BOOKED SUCCESSFULLY!');
            toggleMenu();
           }} type="submit" className="bg-[#5a3d2b] text-white px-6 py-2 rounded-full hover:bg-[#4a2f22] transition">
           BOOK
          </button>
        </div>
      </form>
    </div>
  );
};

export default ConsultForm;
