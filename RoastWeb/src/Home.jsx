import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/Hero';
import AboutRoastAI from './components/AboutRoastAI';
import HowItWorksSteps from './components/HowItWorksSteps';
import NewsLetter from './components/NewsLetter';
import FAQ from './components/FAQ';
 
const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};
 
const Home = () => (
  <div
    style={{
      background: "linear-gradient(160deg, #0a0a0f 0%, #0c0a14 50%, #0f0a0a 100%)",
      minHeight: "100vh",
    }}
  >
    <Navbar />
 
    {[HeroSection, AboutRoastAI, HowItWorksSteps].map((Component, i) => (
      <motion.div
        key={i}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={sectionVariants}
        className="w-full"
      >
        <Component />
      </motion.div>
    ))}
 
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionVariants}
      className="px-4 sm:px-12 lg:px-24 max-w-5xl mx-auto"
    >
      <NewsLetter />
    </motion.div>
 
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionVariants}
      className="w-full"
    >
      <FAQ />
    </motion.div>
 
    <Footer />
  </div>
);
 
export default Home;