import React from "react";
import { motion } from "framer-motion";

function Contact() {
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1>Contact Us</h1>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" rows="4"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </motion.div>
  );
}

export default Contact;
