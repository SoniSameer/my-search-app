import React, { useEffect, useState } from 'react';
import SearchBox from './components/SearchBox';
import DestinationFacet from './components/DestinationFacet';
import ResultsList from './components/ResultsList';
import { engine } from './lib/engine';

interface Trip {
  id: string;
  title: string;
  destination: string;
  duration: number;
  price: number;
  description: string;
}

function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Trip[]>([]);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [facets, setFacets] = useState<{value: string, count: number}[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Subscribe to engine state updates
  useEffect(() => {
    const unsubscribe = (engine as any).subscribe(() => {
      const state = (engine as any).getState();
      setResults(state.results);
      setFacets(state.facets.get('destination') || []);
      setIsLoading(false);
    });

    // Initial search to load data
    handleSearch('');

    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, []);

  const handleSearch = (newQuery: string) => {
    setIsLoading(true);
    setQuery(newQuery);
    (engine as any).dispatch({
      type: 'updateQuery',
      payload: newQuery
    });
  };

  const handleFilterChange = (value: string) => {
    (engine as any).dispatch({
      type: 'toggleFilter',
      payload: value
    });
    
    // Update local state to match engine state
    if (selectedFilters.includes(value)) {
      setSelectedFilters(selectedFilters.filter(filter => filter !== value));
    } else {
      setSelectedFilters([...selectedFilters, value]);
    }
  };

  const handleClearFilters = () => {
    (engine as any).dispatch({
      type: 'clearFilters'
    });
    setSelectedFilters([]);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Travel Search</h1>
          <p className="mt-2 text-gray-600">Find your perfect trip from our extensive catalog</p>
        </div>
        
        <SearchBox onSearch={handleSearch} initialQuery={query} />
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left sidebar for facets */}
          <div className="md:w-64 flex-shrink-0">
            <DestinationFacet 
              facets={facets}
              selectedValues={selectedFilters}
              onChange={handleFilterChange}
              onClear={handleClearFilters}
            />
          </div>
          
          {/* Main content area for results */}
          <div className="flex-grow">
            <div className="mb-4 flex justify-between items-center">
              <p className="text-sm text-gray-600">
                {results.length} {results.length === 1 ? 'result' : 'results'} 
                {query ? ` for "${query}"` : ''}
              </p>
            </div>
            
            <ResultsList 
              results={results} 
              query={query}
              isLoading={isLoading} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;