import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <section className="bg-gray-50 text-gray-800 pt-24 pb-16 px-6 md:px-12 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-blue-600">SkillCoach</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Empowering growth through personalized coaching, SkillCoach bridges the gap 
            between learning and achievement for students, professionals, and teams.
          </p>
        </motion.div>

        {/* About Content Section */}
        <div className="flex flex-col md:flex-row items-center md:space-x-10">
          
          {/* Left Image with animation */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 mb-10 md:mb-0"
          >
            <img
              src=".\src\assets\images\about.jpg"
              alt="Coaching Illustration"
              className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-500"
            />
          </motion.div>

          {/* Right Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 space-y-6"
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-semibold text-blue-700"
            >
              Our Mission
            </motion.h3>
            <p className="text-gray-700 leading-relaxed">
              At SkillCoach, we believe that learning is a lifelong journey. Our mission 
              is to create a platform that helps individuals identify their strengths, 
              overcome challenges, and unlock their true potential through guided coaching 
              and data-backed insights.
            </p>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-semibold text-blue-700"
            >
              What We Offer
            </motion.h3>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <motion.li whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}>
                Personalized one-on-one coaching programs
              </motion.li>
              <motion.li whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}>
                Team collaboration and leadership development
              </motion.li>
              <motion.li whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}>
                AI-powered analytics to track progress and performance
              </motion.li>
              <motion.li whileHover={{ scale: 1.05 }} transition={{ type: "spring", stiffness: 200 }}>
                Career growth and goal achievement support
              </motion.li>
            </ul>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl font-semibold text-blue-700"
            >
              Our Vision
            </motion.h3>
            <p className="text-gray-700 leading-relaxed">
              We aim to redefine the coaching experience by integrating technology, 
              empathy, and expert mentorship. Whether you're a student, educator, or 
              organization, SkillCoach empowers you to transform potential into performance.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
