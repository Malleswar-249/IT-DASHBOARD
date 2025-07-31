import React from 'react';

const Contact = () => {
  return (
    <section className="min-h-screen bg-gray-900 dark:from-gray-900 dark:to-gray-800 px-6 py-20">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white dark:text-white mb-6">
          Contact Us
        </h2>
        <p className="text-white dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          We're here to help! Fill out the form below and our team will get back to you as soon as possible.
        </p>

        <form className="bg-blue-100 dark:bg-gray-800 shadow-xl rounded-lg p-8 grid gap-6 max-w-3xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="First Name"
              className="px-4 py-3 rounded border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              className="px-4 py-3 rounded border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full px-4 py-3 rounded border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
