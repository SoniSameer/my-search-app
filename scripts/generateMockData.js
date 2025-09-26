const fs = require('fs');
const path = require('path');

// Possible values for generating mock data
const destinations = [
  'Paris, France',
  'Tokyo, Japan',
  'Bali, Indonesia',
  'New York, USA',
  'Rome, Italy',
  'Sydney, Australia',
  'London, UK',
  'Barcelona, Spain',
  'Dubai, UAE',
  'Santorini, Greece',
  'Rio de Janeiro, Brazil',
  'Marrakech, Morocco',
  'Kyoto, Japan',
  'Amsterdam, Netherlands',
  'Cape Town, South Africa'
];

const activities = [
  'Adventure Tour',
  'Cultural Experience',
  'Beach Getaway',
  'City Break',
  'Culinary Tour',
  'Historic Journey',
  'Relaxation Retreat',
  'Wildlife Safari',
  'Shopping Trip',
  'Romantic Escape',
  'Family Vacation',
  'Business Trip',
  'Hiking Expedition',
  'Photography Tour',
  'Luxury Cruise'
];

const descriptionTemplates = [
  'Experience the magic of DESTINATION with our DURATION-day ACTIVITY. Perfect for travelers seeking authentic experiences.',
  'Discover the beauty of DESTINATION during this unforgettable DURATION-day journey. Our ACTIVITY package includes all essentials.',
  'Enjoy DESTINATION like never before with our popular ACTIVITY. This DURATION-day trip is our bestseller for good reason.',
  'Escape to DESTINATION with our carefully crafted ACTIVITY. DURATION days of unforgettable experiences await you.',
  'Immerse yourself in the culture of DESTINATION with our exclusive ACTIVITY. DURATION days to create lasting memories.',
  'DESTINATION awaits! Our DURATION-day ACTIVITY offers the perfect balance of adventure and relaxation.',
  'Our DURATION-day trip to DESTINATION offers the ultimate ACTIVITY experience with expert local guides.',
  'Visit DESTINATION and enjoy our signature ACTIVITY package. DURATION days of expertly planned activities.',
  `DESTINATION's charm comes alive in our DURATION-day ACTIVITY. Highly rated by past travelers!`,
  'Explore the hidden gems of DESTINATION with our DURATION-day ACTIVITY, carefully designed for maximum enjoyment.'
];

// Generate a random integer between min and max (inclusive)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate a single mock trip record
function generateMockTrip(id) {
  const destination = destinations[randomInt(0, destinations.length - 1)];
  const activity = activities[randomInt(0, activities.length - 1)];
  const duration = randomInt(1, 14);
  
  // Base price calculation with some randomization
  let basePrice = 0;
  if (duration <= 3) basePrice = randomInt(300, 1000);
  else if (duration <= 7) basePrice = randomInt(800, 2500);
  else basePrice = randomInt(2000, 5000);
  
  // Add destination factor
  const destIndex = destinations.indexOf(destination);
  const destFactor = 1 + (destIndex / destinations.length);
  const price = Math.round(basePrice * destFactor);
  
  // Generate title
  const title = `${activity} in ${destination}`;
  
  // Generate description
  let descTemplate = descriptionTemplates[randomInt(0, descriptionTemplates.length - 1)];
  const description = descTemplate
    .replace('DESTINATION', destination)
    .replace('DURATION', duration)
    .replace('ACTIVITY', activity.toLowerCase());
  
  return {
    id: `trip-${id}`,
    title,
    destination,
    duration,
    price,
    description
  };
}

// Generate 50,000+ trip records
function generateMockData(count = 50000) {
  console.log(`Generating ${count} mock trip records...`);
  const mockData = [];
  
  for (let i = 1; i <= count; i++) {
    mockData.push(generateMockTrip(i));
    
    // Log progress
    if (i % 10000 === 0) {
      console.log(`Generated ${i} records...`);
    }
  }
  
  return mockData;
}

// Main execution
const count = 50000;
const mockData = generateMockData(count);

const outputPath = path.join(__dirname, '..', 'public', 'mock-data.json');
fs.writeFileSync(outputPath, JSON.stringify(mockData), 'utf8');

console.log(`Successfully generated ${count} mock records in public/mock-data.json`);
console.log(`File size: ${(fs.statSync(outputPath).size / (1024 * 1024)).toFixed(2)} MB`);