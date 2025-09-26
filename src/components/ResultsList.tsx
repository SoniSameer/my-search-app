import React from 'react';
import { engine } from '../lib/engine';

interface Trip {
  id: string;
  title: string;
  destination: string;
  duration: number;
  price: number;
  description: string;
}

interface ResultsListProps {
  results: Trip[];
  query: string;
  isLoading?: boolean;
}

const ResultsList: React.FC<ResultsListProps> = ({ results, query, isLoading = false }) => {
  const handleResultClick = (result: Trip, index: number) => {
    // Log analytics
    (engine as any).logAnalytics?.({
      event: 'click',
      id: result.id,
      title: result.title,
      position: index + 1,
      query: query,
      timestamp: new Date().toISOString()
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow p-6 text-center">
        <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
        <p className="text-gray-500">
          Try adjusting your search or filter to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {results.map((result, index) => (
        <div 
          key={result.id}
          onClick={() => handleResultClick(result, index)}
          className="bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer"
        >
          {/* Image placeholder - in a real app, this would be a trip image */}
          <div className="h-40 bg-gradient-to-r from-blue-500 to-purple-600 relative">
            <div className="absolute bottom-0 right-0 bg-white bg-opacity-90 px-3 py-1 m-3 rounded-lg">
              <span className="font-bold text-gray-800">${result.price}</span>
            </div>
          </div>
          
          <div className="p-5">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
              {result.title}
            </h3>
            
            <div className="flex items-center text-sm text-gray-500 mb-3">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
              </svg>
              <span>{result.destination}</span>
              
              <span className="mx-2">•</span>
              
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
              </svg>
              <span>{result.duration} {result.duration === 1 ? 'day' : 'days'}</span>
            </div>
            
            <p className="text-sm text-gray-600 line-clamp-3">
              {result.description}
            </p>
            
            <div className="mt-4 pt-3 border-t border-gray-100">
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View Details →
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ResultsList;