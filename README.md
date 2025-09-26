# Custom Search Interface

A React application with TypeScript that provides a custom search interface, featuring a search box, faceted filtering, and a results display with analytics tracking. This project can be run with mock data for development or integrated with the Coveo Headless search API for production use.

## Features

- Search functionality with real-time filtering
- Faceted navigation by destination
- Responsive grid layout for search results
- Analytics tracking (console logs)
- Mock data generation for development
- Easy toggle between mock and real Coveo search engine

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
Generate mock data:
node scripts/generateMockData.js
Start the development server:
npm start
Mock Data
The project includes a script to generate 50,000+ mock travel records:

node scripts/generateMockData.js
This will create a mock-data.json file in the public directory with randomly generated trip data including destinations, durations, prices, and descriptions.

Switching to Real Coveo Engine
To use the real Coveo Headless search engine instead of mock data:

Open src/lib/engine.ts
Change USE_MOCK_ENGINE from true to false
Replace the placeholder values:
COVEO_ORG_ID with your Coveo organization ID
COVEO_API_KEY with your Coveo API key
const USE_MOCK_ENGINE = false; // Changed from true
const COVEO_ORG_ID = 'your-actual-organization-id';
const COVEO_API_KEY = 'your-actual-api-key';
Deployment to Netlify
To deploy this application to Netlify:

Create a Netlify account if you don't have one
Install Netlify CLI: npm install netlify-cli -g
Build your application: npm run build
Deploy using the CLI: netlify deploy
Follow the prompts to complete your deployment
Alternatively, you can connect your GitHub repository to Netlify for automatic deployments.

Project Structure
src/components/ - React components for the search interface
src/lib/ - Configuration for the search engine
public/ - Static assets and generated mock data
scripts/ - Utility scripts like the mock data generator
Development Notes
The application uses Tailwind CSS for styling
Component state management is handled through the engine subscription model
Analytics events are currently logged to the console
Mock engine provides a development experience similar to the real Coveo engine

## Running the Project

After setting up the project structure as described above:

1. Install dependencies:
   ```bash
   npm install
Generate mock data:

node scripts/generateMockData.js
Start the development server:

npm start
The application will be available at http://localhost:3000

[Start build]