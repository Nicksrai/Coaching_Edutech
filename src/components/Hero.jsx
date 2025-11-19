import React from "react";
import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white pt-32 pb-20 px-6 md:px-12 flex flex-col md:flex-row items-center justify-between">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-xl text-center md:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Empower Growth with <br />
          <span className="text-yellow-300">Personalized Coaching</span>
        </h1>
        <p className="text-lg mb-8 text-indigo-100">
          Unlock your potential with expert guidance designed for individuals,
          teams, and organizations.
        </p>

        <ScrollLink to="features" smooth={true} duration={600}>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-indigo-900 font-semibold px-8 py-3 rounded-full shadow-md transition">
            Explore Features
          </button>
        </ScrollLink>
      </motion.div>

      <motion.img
        src=".\src\assets\images\home.jpg"
        alt="Coaching Illustration"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-72 md:w-1/2 mt-10 md:mt-0"
      />
    </section>
  );
}

export default Hero;
