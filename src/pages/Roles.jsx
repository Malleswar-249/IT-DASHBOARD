import React from 'react';
import { motion } from 'framer-motion';

const roles = [
  "Cloud Computing", "Cyber Security", "Mobile App Development","Data Science","Web Development","Sales",  "Analyst", "Prompt Engineer",  "Frontend Engineer","Backend Engineer","UI/UX Designer", "Tester"];

const TypingEffect = ({ words }) => {
  const [index, setIndex] = React.useState(0);
  const [subIndex, setSubIndex] = React.useState(0);
  const [reverse, setReverse] = React.useState(false);

  React.useEffect(() => {
    if (index === words.length) return;

    const timeout = setTimeout(() => {
      setSubIndex(prev => reverse ? prev - 1 : prev + 1);

      if (!reverse && subIndex === words[index].length) {
        setReverse(true);
      } else if (reverse && subIndex === 0) {
        setReverse(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, reverse ? 60 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span>
      {words[index]?.substring(0, subIndex)}
      <span className="border-r-2 border-blue-500 animate-pulse ml-1" />
    </span>
  );
};

const RolesBanner = () => {
  return (
    <>
      {/* Roles Banner Section */}
      <section className="min-h-[40vh] bg-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
        <div className="text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            We have a wide variety of roles in our company.
          </motion.h2>

          <motion.div
            className="text-xl md:text-2xl font-semibold text-blue-600 dark:text-blue-400 mt-2 h-10"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <TypingEffect words={roles} />
          </motion.div>
        </div>
      </section>



        <div className="max-w-6xl mx-auto">

          <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Web Development",
                desc: "Learn HTML, CSS, JavaScript, React, and more to build modern, responsive websites."
              },
              {
                title: "Data Science",
                desc: "Explore Python, data visualization, machine learning, and real-world analytics projects."
              },
              {
                title: "Cloud Computing",
                desc: "Understand AWS, Azure, DevOps practices, and cloud deployment for scalable apps."
              },
              {
                title: "Cyber Security",
                desc: "Learn how to protect systems from threats and build a secure IT environment."
              },
              {
                title: "Mobile App Development",
                desc: "Design and develop Android and iOS apps using Flutter and React Native."
              },
              {
                title: "UI/UX Design",
                desc: "Create intuitive and engaging designs with tools like Figma and Adobe XD."
              }
            ].map((course, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-lg transition">
                <h4 className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">{course.title}</h4>
                <p className="text-gray-600 dark:text-gray-300">{course.desc}</p>
              </div>
            ))}
          </div>
        </div>
    </>
  );
};

export default RolesBanner;
