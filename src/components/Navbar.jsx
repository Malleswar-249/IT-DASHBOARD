import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { FaChevronDown } from 'react-icons/fa';
import Logo from '../assets/Logo.png';

const MobileDropdown = ({ title, links }) => {
  const [open, setOpen] = useState(false);

  return (
    <li className="mb-4">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold">{title}</span>
        <FaChevronDown
          className={`text-sm transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="ml-4 mt-2 space-y-1 overflow-hidden"
          >
            {links.map(({ label, to }, idx) => (
              <li key={idx}>
                <RouterLink to={to} className="block text-sm hover:text-blue-300">
                  {label}
                </RouterLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

const DesktopDropdown = ({ title, links }) => {
  const [open, setOpen] = useState(false);

  return (
    <li
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex items-center gap-1 cursor-pointer hover:text-blue-300 transition">
        {title}
        <FaChevronDown
          className={`text-xs mt-1 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </div>

      <AnimatePresence>
        {open && (
          <motion.ul
            key="dropdown"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute mt-2 bg-white text-black rounded-xl shadow-lg w-44 py-2 z-50"
          >
            {links.map(({ label, to }, index) => (
              <motion.li
                key={index}
                whileHover={{ scale: 1.05 }}
                className="px-4 py-2 hover:bg-blue-100 rounded-md"
              >
                <RouterLink to={to}>{label}</RouterLink>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
};

const Navbar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const dropdownItems = {
    Services: [
      { label: 'N CRM', to: '/n-crm' },
      { label: 'N Sites', to: '/n-sites' },
      { label: 'N Suite', to: '/n-suite' },
      { label: 'N Learn', to: '/n-learn' },
    ],
    Support: [{ label: 'Contact Us', to: '/contact' }],
    Company: [{ label: 'About Us', to: '/about' }],
    Career: [
      { label: 'Job Roles', to: '/job-roles' },
      { label: 'Jobs Post', to: '/jobs-post' },
    ],
  };

  return (
    <nav className="bg-[#ffffff] text-black shadow-md px-4 py-4">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        {/* Logo */}
        <RouterLink to="/">
          <img src={Logo} alt="Dashboard" className="h-10" />
        </RouterLink>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-6 font-semibold">
           <li>
            <RouterLink to="/ " className="hover:text-blue-500 transition">
              Home
            </RouterLink>
          </li>
          <DesktopDropdown title="Services" links={dropdownItems.Services} />
          <DesktopDropdown title="Support" links={dropdownItems.Support} />
          <DesktopDropdown title="Company" links={dropdownItems.Company} />
          <DesktopDropdown title="Career" links={dropdownItems.Career} />
        </ul>

        {/* Right Side Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 pr-10 rounded-full border text-sm"
            />

          </div>

          {/* Language */}
          <span className="text-sm">EN</span>

          {/* Login */}
          <RouterLink to="/login" className="text-sm hover:text-blue-500 transition">
            Login
          </RouterLink>

          {/* Book a Demo */}
          <RouterLink
            to="/book"
            className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-5 py-2 rounded-md hover:opacity-90 transition text-sm"
          >
            Book a Demo
          </RouterLink>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileOpen(!isMobileOpen)}>
            {isMobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden px-4 mt-4 space-y-4"
          >
            {/* Mobile Search */}
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 rounded-md border text-black"
            />

            <ul className="space-y-4">
              <MobileDropdown title="Services" links={dropdownItems.Services} />
              <li>
                <RouterLink to="/customers" className="block text-sm hover:text-blue-500">
                  Customers
                </RouterLink>
              </li>
              <MobileDropdown title="Support" links={dropdownItems.Support} />
              <MobileDropdown title="Company" links={dropdownItems.Company} />
              <MobileDropdown title="Career" links={dropdownItems.Career} />
              <li>
                <RouterLink
                  to="/login"
                  className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Login
                </RouterLink>
              </li>
              <li>
                <RouterLink
                  to="/book-demo"
                  className="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded hover:opacity-90 transition"
                >
                  Book a Demo
                </RouterLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
