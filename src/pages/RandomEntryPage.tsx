import React, { useState, useEffect, useCallback } from 'react';
import { getRandomEntry } from '../services/api';
import { useApi } from '../hooks/useApi';
import EntryCard from '../components/EntryCard';
import SkeletonCard from '../components/SkeletonCard';
import ErrorDisplay from '../components/ErrorDisplay';
import CategoryFilter from '../components/CategoryFilter';
import { motion, AnimatePresence, type Transition } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, x: -100 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: 100 },
};

const pageTransition: Transition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

const RandomEntryPage: React.FC = () => {
  const { data: entry, loading, error, request: fetchRandomEntry } = useApi(getRandomEntry);
  const [category, setCategory] = useState('All');
  const [isFetchingNew, setIsFetchingNew] = useState(false);

  const handleFetch = useCallback(async (isNew: boolean) => {
      if (isNew) setIsFetchingNew(true);
      const selectedCategory = category === 'All' ? undefined : category;
      await fetchRandomEntry(selectedCategory);
      if (isNew) setIsFetchingNew(false);
  }, [category, fetchRandomEntry]);

  useEffect(() => {
    handleFetch(false);
  }, [category]); // handleFetch is not needed here as it's stable due to useCallback

  const handleGetNew = () => {
    handleFetch(true);
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      className="container mx-auto"
    >
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold text-white">Random API Entry</h1>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <CategoryFilter selectedCategory={category} onCategoryChange={setCategory} />
          <button
            onClick={handleGetNew}
            disabled={isFetchingNew || loading}
            className="w-full sm:w-auto flex items-center justify-center px-6 py-2 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600 transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
          >
            {isFetchingNew ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              'Get New Entry'
            )}
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        {loading && !isFetchingNew ? (
          <div className="w-full max-w-2xl"><SkeletonCard /></div>
        ) : error ? (
          <ErrorDisplay message={error} onRetry={() => handleFetch(false)} />
        ) : (
          <AnimatePresence mode="wait">
            {entry && (
              <motion.div
                key={entry.API + entry.Category}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-2xl"
              >
                <EntryCard entry={entry} />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
};

export default RandomEntryPage;