import React from 'react';

const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f2f2f2] dark:bg-black px-4">
      <div className="bg-white dark:bg-gray-900 shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-white">Create Your Account</h2>
        <form className="space-y-5">
          <input type="text" placeholder="Full Name" className="w-full px-4 py-2 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-black dark:text-white focus:ring-2 focus:ring-blue-500" />
          <input type="email" placeholder="Email" className="w-full px-4 py-2 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-black dark:text-white focus:ring-2 focus:ring-blue-500" />
          <input type="password" placeholder="Password" className="w-full px-4 py-2 rounded-lg border dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-black dark:text-white focus:ring-2 focus:ring-blue-500" />
          <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
