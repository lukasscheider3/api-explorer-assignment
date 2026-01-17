import React from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import AnimatedBackground from '../components/AnimatedBackground';

const pageVariants = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  out: { opacity: 0 },
};

const pageTransition = {
  duration: 0.5,
};

const AnimatedButton: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <Link to={to}>
    <motion.button
      className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-medium text-green-400 transition duration-300 ease-out border-2 border-green-500 rounded-md shadow-md group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="absolute inset-0 w-full h-full bg-gradient-to-br from-green-500 via-green-600 to-green-700"></span>
      <span className="absolute bottom-0 right-0 block w-64 h-64 mb-32 mr-4 transition duration-500 origin-bottom-left transform rotate-45 translate-x-24 bg-gray-900 rounded-full opacity-30 group-hover:rotate-90 ease"></span>
      <span className="relative text-white text-lg">{children}</span>
    </motion.button>
  </Link>
);

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: "easeInOut",
    },
  },
};

const LandingPage: React.FC = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="relative flex flex-col items-center justify-center min-h-[calc(100vh-15rem)] text-center overflow-hidden"
    >
      <AnimatedBackground />
      <motion.div
        className="relative z-10 flex flex-col items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold text-white tracking-tight"
          variants={itemVariants}
        >
          Welcome to the <span className="text-green-400">API Explorer</span>
        </motion.h1>
        <motion.p
          className="max-w-2xl mt-6 text-lg md:text-xl text-gray-400"
          variants={itemVariants}
        >
          Discover, filter, and visualize a vast collection of public APIs. Your journey into the world of open data starts here.
        </motion.p>
        <motion.div
          className="mt-12 flex flex-col sm:flex-row gap-6"
          variants={itemVariants}
        >
          <AnimatedButton to="/random">Find a Random API</AnimatedButton>
          <AnimatedButton to="/all">Explore All APIs</AnimatedButton>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default LandingPage;
