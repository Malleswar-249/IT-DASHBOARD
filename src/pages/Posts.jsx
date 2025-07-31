import React from 'react';
import { motion } from 'framer-motion';

const HiringNotice = () => {
  return (
    <section className="flex items-center justify-center min-h-[50vh] bg-gradient-to-br from-gray-900 to-white dark:from-gray-800 dark:to-gray-900 px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white text-center px-8 py-10 rounded-2xl shadow-xl"
      >
        <motion.h2
          className="text-3xl md:text-4xl font-extrabold"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          🚀 We will hire soon!
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-300 mt-4 text-lg">
          Stay tuned for exciting job openings and career opportunities.
        </p>
      </motion.div>
    </section>
  );
};

export default HiringNotice;
