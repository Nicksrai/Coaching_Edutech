import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold mb-3">SuccessNation</h2>
          <p className="text-blue-100 leading-relaxed">
            Empowering individuals and teams through personalized coaching and AI-driven insights.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-blue-100">
            <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
            <li><Link to="/solutions" className="hover:text-yellow-300 transition">Solutions</Link></li>
            <li><Link to="/about" className="hover:text-yellow-300 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-blue-100">
            <li>Email: <a href="mailto:support@skillcoach.com" className="hover:text-yellow-300 transition">support@skillcoach.com</a></li>
            <li>Phone: <span className="text-yellow-200">+91 98765 43210</span></li>
            <li>Location: Pune, India</li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-white">
            <a href="#" className="bg-blue-500 hover:bg-blue-400 p-3 rounded-full transition">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-pink-500 hover:bg-pink-400 p-3 rounded-full transition">
              <FaInstagram />
            </a>
            <a href="#" className="bg-sky-400 hover:bg-sky-300 p-3 rounded-full transition">
              <FaTwitter />
            </a>
            <a href="#" className="bg-blue-800 hover:bg-blue-700 p-3 rounded-full transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-blue-400 my-8"></div>

      {/* Copyright */}
      <div className="text-center text-blue-100 text-sm">
        © {new Date().getFullYear()} <span className="font-semibold">SkillCoach</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
