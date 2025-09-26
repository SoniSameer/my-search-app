import React from 'react';

interface FacetValue {
  value: string;
  count: number;
}

interface DestinationFacetProps {
  facets: FacetValue[];
  selectedValues: string[];
  onChange: (value: string) => void;
  onClear: () => void;
}

const DestinationFacet: React.FC<DestinationFacetProps> = ({
  facets,
  selectedValues,
  onChange,
  onClear
}) => {
  // Take only the top 15 facets to avoid overwhelming the UI
  const topFacets = facets.slice(0, 15);
  
  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Destinations</h2>
        {selectedValues.length > 0 && (
          <button 
            onClick={onClear}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Clear all
          </button>
        )}
      </div>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {topFacets.length === 0 ? (
          <p className="text-sm text-gray-500">No destinations available</p>
        ) : (
          topFacets.map((facet) => (
            <div key={facet.value} className="flex items-center">
              <input
                id={`facet-${facet.value}`}
                type="checkbox"
                checked={selectedValues.includes(facet.value)}
                onChange={() => onChange(facet.value)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
              />
              <label
                htmlFor={`facet-${facet.value}`}
                className="ml-2 text-sm font-medium text-gray-900 flex-1"
              >
                {facet.value}
              </label>
              <span className="text-xs font-semibold bg-gray-100 text-gray-600 py-1 px-2 rounded-full">
                {facet.count}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DestinationFacet;