import React from 'react';
import { motion } from 'framer-motion';

const NoResults: React.FC<{ message?: string }> = ({ message = "No entries found matching your criteria." }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center text-center p-12 bg-[#1a1a1a]/50 border border-gray-800 rounded-lg"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h3 className="text-2xl font-semibold text-gray-300">No Results</h3>
      <p className="text-gray-500 mt-2">{message}</p>
    </motion.div>
  );
};

export default NoResults;
