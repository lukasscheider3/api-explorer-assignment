import React, { useState, useEffect, useMemo } from 'react';
import { getAllEntries } from '../services/api';
import type { CategoryCount } from '../types';
import { useApi } from '../hooks/useApi';
import { useDebounce } from '../hooks/useDebounce';
import EntryCard from '../components/EntryCard';
import SkeletonCard from '../components/SkeletonCard';
import ErrorDisplay from '../components/ErrorDisplay';
import CategoryFilter from '../components/CategoryFilter';
import SearchBar from '../components/SearchBar';
import BarChart from '../components/BarChart';
import PieChart from '../components/PieChart';
import NoResults from '../components/NoResults';
import Pagination from '../components/Pagination';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { motion, AnimatePresence, type Transition } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, x: 100 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -100 },
};

const pageTransition: Transition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

const ITEMS_PER_PAGE = 12;

const AllEntriesPage: React.FC = () => {
  const { data: allEntries, loading, error, request: fetchEntries } = useApi(getAllEntries);
  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCharts, setShowCharts] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const filteredEntries = useMemo(() => {
    if (!allEntries) return [];
    return allEntries
      .filter(entry => category === 'All' || entry.Category === category)
      .filter(entry =>
        entry.API.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        entry.Description.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      );
  }, [allEntries, category, debouncedSearchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [category, debouncedSearchTerm]);

  const paginatedEntries = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredEntries.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredEntries, currentPage]);

  const totalPages = Math.ceil(filteredEntries.length / ITEMS_PER_PAGE);

  const categoryData: CategoryCount[] = useMemo(() => {
    if (!allEntries) return [];
    const counts: { [key: string]: number } = {};
    // Chart data should reflect the search term, but not the category filter
    const entriesForChart = allEntries.filter(entry =>
        entry.API.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        entry.Description.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
    );
    entriesForChart.forEach(entry => {
      counts[entry.Category] = (counts[entry.Category] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, y]) => ({ name, y }))
      .sort((a, b) => b.y - a.y);
  }, [allEntries, debouncedSearchTerm]);

  const handleChartClick = (categoryName: string) => {
      setCategory(categoryName);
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
      <ScrollToTopButton />
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-4">All API Entries</h1>
        <div className="flex flex-col md:flex-row gap-4 p-4 bg-[#1a1a1a]/50 border border-gray-800 rounded-lg">
          <div className="flex-grow">
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>
          <div>
            <CategoryFilter selectedCategory={category} onCategoryChange={setCategory} />
          </div>
        </div>
      </div>

      {error && <ErrorDisplay message={error} onRetry={fetchEntries} />}

      {!error && (
        <>
          <div className="mb-8">
            <button
              onClick={() => setShowCharts(!showCharts)}
              className="px-4 py-2 text-sm font-medium text-green-300 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors"
            >
              {showCharts ? 'Hide' : 'Show'} Charts
            </button>
          </div>

          <AnimatePresence>
            {showCharts && !loading && categoryData.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 overflow-hidden"
              >
                <BarChart data={categoryData} onCategoryClick={handleChartClick} />
                        <PieChart 
          data={categoryData} 
          selectedCategory={category}  // <--- DIESE ZEILE HINZUFÜGEN
          onCategoryClick={handleChartClick} 
        />
              </motion.div>
            )}
          </AnimatePresence>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: ITEMS_PER_PAGE }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          ) : (
            <>
              {filteredEntries.length > 0 ? (
                <>
                  <p className="mb-6 text-gray-400" aria-live="polite">{filteredEntries.length} results found.</p>
                  <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence>
                      {paginatedEntries.map((entry, index) => (
                         <motion.div layout key={`${entry.API}-${index}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <EntryCard entry={entry} />
                         </motion.div>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                  <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                </>
              ) : (
                <NoResults />
              )}
            </>
          )}
        </>
      )}
    </motion.div>
  );
};

export default AllEntriesPage;
