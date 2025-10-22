
import React from 'react';
import { NavLink } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-900/95 text-white mt-16">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">MA Repay Care</h3>
            <p className="text-blue-200">Providing compassionate and professional care for your loved ones.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><NavLink to="/" className="text-blue-200 hover:text-white transition-colors">Home</NavLink></li>
              <li><NavLink to="/about" className="text-blue-200 hover:text-white transition-colors">About Us</NavLink></li>
              <li><NavLink to="/services" className="text-blue-200 hover:text-white transition-colors">Services</NavLink></li>
              <li><NavLink to="/contact" className="text-blue-200 hover:text-white transition-colors">Contact</NavLink></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <p className="text-blue-200">123 Care Street, Boston, MA</p>
            <p className="text-blue-200">contact@marepaycare.com</p>
            <p className="text-blue-200">(123) 456-7890</p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-blue-700 text-center text-blue-300">
          <p>&copy; {new Date().getFullYear()} MA Repay Care. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
