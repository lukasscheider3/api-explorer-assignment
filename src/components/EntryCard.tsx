import React from 'react';
import { motion } from 'framer-motion';
import type { APIEntry } from '../types';

interface EntryCardProps {
  entry: APIEntry;
}

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  hover: { y: -5, boxShadow: '0px 10px 30px -5px rgba(50, 205, 50, 0.2)' }
};

const EntryCard: React.FC<EntryCardProps> = ({ entry }) => {
  const getCorsColor = (cors: string) => {
    if (cors === 'yes') return 'text-green-400';
    if (cors === 'no') return 'text-red-400';
    return 'text-yellow-400';
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      transition={{ duration: 0.3 }}
      className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-6 flex flex-col h-full shadow-lg"
    >
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-white pr-4">{entry.API}</h3>
          <span className="flex-shrink-0 text-sm bg-gray-700 text-green-300 px-2 py-1 rounded-full font-mono">{entry.Category}</span>
        </div>
        <p className="text-gray-400 mb-4 text-sm">{entry.Description}</p>
      </div>
      <div className="mt-auto pt-4 border-t border-gray-700/50">
        <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
          <span>Auth: <span className="font-semibold text-gray-300">{entry.Auth || 'None'}</span></span>
          <span>HTTPS: <span className={entry.HTTPS ? 'text-green-400' : 'text-red-400'}>{entry.HTTPS ? 'Yes' : 'No'}</span></span>
          <span>CORS: <span className={getCorsColor(entry.Cors)}>{entry.Cors}</span></span>
        </div>
        <a
          href={entry.Link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-green-600/20 border border-green-500 text-green-300 hover:bg-green-500 hover:text-white transition-all duration-300 font-semibold py-2 rounded-md"
        >
          Visit API
        </a>
      </div>
    </motion.div>
  );
};

export default EntryCard;
