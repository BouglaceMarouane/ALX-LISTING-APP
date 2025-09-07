// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 10000,
} as const;

// UI Configuration
export const UI_CONFIG = {
  MAX_IMAGES_PER_PROPERTY: 10,
  DEFAULT_PAGE_SIZE: 12,
  RATING_SCALE: 5,
} as const;

// Common UI Text
export const UI_TEXT = {
  APP_NAME: 'ALX Listing App',
  APP_DESCRIPTION: 'Find your perfect stay with our Airbnb clone',
  SEARCH_PLACEHOLDER: 'Search destinations...',
  BOOK_NOW: 'Book Now',
  VIEW_DETAILS: 'View Details',
  LOADING: 'Loading...',
  ERROR_MESSAGE: 'Something went wrong. Please try again.',
  NO_RESULTS: 'No properties found matching your criteria.',
} as const;

// Property Types
export const PROPERTY_TYPES = [
  'Apartment',
  'House',
  'Villa',
  'Condo',
  'Studio',
  'Loft',
  'Townhouse',
  'Cabin',
] as const;

// Amenities
export const AMENITIES = [
  'WiFi',
  'Kitchen',
  'Parking',
  'Pool',
  'Gym',
  'Hot Tub',
  'Air Conditioning',
  'Heating',
  'Washer',
  'Dryer',
  'TV',
  'Balcony',
  'Garden',
  'Pet Friendly',
] as const;

// Price Ranges
export const PRICE_RANGES = [
  { label: 'Under $50', min: 0, max: 50 },
  { label: '$50 - $100', min: 50, max: 100 },
  { label: '$100 - $200', min: 100, max: 200 },
  { label: '$200 - $500', min: 200, max: 500 },
  { label: 'Over $500', min: 500, max: Infinity },
] as const;
