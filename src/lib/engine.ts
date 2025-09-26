import type { SearchEngine } from '@coveo/headless';
import {
  buildSearchEngine,
} from '@coveo/headless';
import axios from 'axios';

// Toggle between mock mode and real Coveo engine
const USE_MOCK_ENGINE = true; // Change this to false to use real Coveo engine

// For real Coveo implementation, replace these values
const COVEO_ORG_ID = 'your-organization-id';
const COVEO_API_KEY = 'your-api-key';

// Mock data
interface MockTrip {
  id: string;
  title: string;
  destination: string;
  duration: number;
  price: number;
  description: string;
}

class MockEngine {
  private mockData: MockTrip[] = [];
  private searchState = {
    query: '',
    filters: new Set<string>(),
    results: [] as MockTrip[],
    facets: new Map<string, { value: string; count: number }[]>()
  };

  private listeners: (() => void)[] = [];

  constructor() {
    this.loadMockData();
  }

  private async loadMockData() {
    try {
      const response = await axios.get('/mock-data.json');
      this.mockData = response.data;
      this.updateResults();
    } catch (error) {
      console.error('Failed to load mock data:', error);
      this.mockData = [];
    }
  }

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  dispatch(action: any) {
    // Handle different actions
    if (action.type === 'updateQuery') {
      this.searchState.query = action.payload;
      this.updateResults();
    } else if (action.type === 'toggleFilter') {
      if (this.searchState.filters.has(action.payload)) {
        this.searchState.filters.delete(action.payload);
      } else {
        this.searchState.filters.add(action.payload);
      }
      this.updateResults();
    } else if (action.type === 'clearFilters') {
      this.searchState.filters.clear();
      this.updateResults();
    }

    // Notify listeners
    this.listeners.forEach(listener => listener());
  }

  private updateResults() {
    // Filter results based on query and filters
    this.searchState.results = this.mockData.filter(item => {
      // Check if matches query
      const matchesQuery = this.searchState.query === '' || 
        item.title.toLowerCase().includes(this.searchState.query.toLowerCase()) ||
        item.description.toLowerCase().includes(this.searchState.query.toLowerCase());
      
      // Check if matches filters
      const matchesFilter = this.searchState.filters.size === 0 || 
        this.searchState.filters.has(item.destination);
      
      return matchesQuery && matchesFilter;
    });

    // Update facets
    this.updateFacets();
  }

  private updateFacets() {
    // Count occurrences of each destination in filtered results
    const destinationCounts = new Map<string, number>();
    
    // First filter by query only to show all possible filter options
    const queryFilteredResults = this.mockData.filter(item => 
      this.searchState.query === '' || 
      item.title.toLowerCase().includes(this.searchState.query.toLowerCase()) ||
      item.description.toLowerCase().includes(this.searchState.query.toLowerCase())
    );
    
    queryFilteredResults.forEach(item => {
      const count = destinationCounts.get(item.destination) || 0;
      destinationCounts.set(item.destination, count + 1);
    });
    
    // Convert to array of {value, count} objects
    const destinationFacets = Array.from(destinationCounts.entries())
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count); // Sort by count descending
    
    this.searchState.facets.set('destination', destinationFacets);
  }

  getState() {
    return {
      results: this.searchState.results,
      query: this.searchState.query,
      filters: Array.from(this.searchState.filters),
      facets: this.searchState.facets,
      resultsCount: this.searchState.results.length
    };
  }

  logAnalytics(eventData: any) {
    console.log('Analytics Event:', {
      ...eventData,
      timestamp: new Date().toISOString()
    });
  }
}

// Function to initialize the engine (real or mock)
export function initSearchEngine(): MockEngine | SearchEngine {
  if (USE_MOCK_ENGINE) {
    console.log('Using mock search engine');
    return new MockEngine();
  } else {
    console.log('Using Coveo search engine');
    return buildSearchEngine({
      configuration: {
        organizationId: COVEO_ORG_ID,
        accessToken: COVEO_API_KEY,
      }
    });
  }
}

export const engine = initSearchEngine();