import React from 'react';
import { motion } from 'framer-motion';

const Spinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-full">
      <motion.div
        className="w-16 h-16 border-4 border-t-4 border-gray-600 border-t-green-400 rounded-full"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 1
        }}
      />
    </div>
  );
};

export default Spinner;
