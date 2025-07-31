import React from 'react';
import { motion } from 'framer-motion';
import about from '../assets/about.gif';

const AboutUs = () => {
  return (
    <section className="bg-gray-900 dark:bg-gray-900 py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold text-white dark:text-white mb-6">
            About Us
          </h2>
          <p className="text-lg text-white dark:text-gray-300 mb-6 leading-relaxed">
            We are a team of passionate technologists and strategists committed to building modern, scalable, and secure digital solutions. With a deep focus on innovation, user experience, and business alignment, we help enterprises and startups unlock their full potential through cutting-edge platforms and services.
          </p>
          <p className="text-md text-white dark:text-gray-400">
            Our mission is to empower businesses with intelligent systems that streamline operations, enhance customer engagement, and drive measurable growth in a fast-paced digital economy.
          </p>
        </motion.div>

        { }
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center"
        >
          <img
            src={about}
            alt="About Illustration"
            className="w-full max-w-md rounded-2xl shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
