import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlight from './components/Highlight';

// Home Sections
import NSites from './pages/NSites';
import About from './pages/About';
import Contact from './pages/Contact';

// Service Pages
import NCRM from './pages/NCRM';
import NSuite from './pages/NSuite';
import NLearn from './pages/NLearn';

// Career Pages
import Roles from './pages/Roles';
import Post from './pages/Posts';

// Auth Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';

// Booking
import Book from './pages/book';

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <NSites />
              <Contact />  
              <Highlight />            
            </>
          }
        />

        {/* Services */}
        <Route path="/n-crm" element={<NCRM />} />
        <Route path="/n-suite" element={<NSuite />} />
        <Route path="/n-learn" element={<NLearn />} />
        <Route path="/n-sites" element={<NSites />} />

        {/* Company */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Career */}
        <Route path="/job-roles" element={<Roles />} />
        <Route path="/jobs-post" element={<Post />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Book Demo */}
        <Route path="/book" element={<Book />} />
      </Routes>
    </Router>
  );
}

export default App;
