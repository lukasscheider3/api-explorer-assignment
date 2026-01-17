import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-6 flex flex-col h-full shadow-lg animate-pulse">
      <div className="flex-grow">
        <div className="flex justify-between items-start mb-3">
          <div className="h-6 bg-gray-700 rounded w-3/5"></div>
          <div className="h-6 bg-gray-700 rounded w-1/4"></div>
        </div>
        <div className="h-4 bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-700 rounded w-5/6"></div>
      </div>
      <div className="mt-auto pt-4 border-t border-gray-700/50">
        <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
          <div className="h-3 bg-gray-700 rounded w-1/4"></div>
          <div className="h-3 bg-gray-700 rounded w-1/4"></div>
          <div className="h-3 bg-gray-700 rounded w-1/4"></div>
        </div>
        <div className="h-10 bg-gray-700 rounded-md"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
