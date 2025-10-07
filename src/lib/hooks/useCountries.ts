'use client'

import { useQuery } from '@tanstack/react-query'

// Mock data for countries - in a real app this would come from your API
const mockCountriesData = [
  {
    id: 'ita',
    name: 'Italy',
    code: 'ITA',
    flag: '🇮🇹',
    dishCount: 45,
    description: 'Home to pizza, pasta, and countless regional specialties',
    continent: 'Europe',
    popularDishes: ['Pizza Margherita', 'Spaghetti Carbonara', 'Risotto', 'Gelato']
  },
  {
    id: 'fra',
    name: 'France',
    code: 'FRA',
    flag: '🇫🇷',
    dishCount: 38,
    description: 'Culinary capital known for fine dining and pastries',
    continent: 'Europe',
    popularDishes: ['Croissant', 'Coq au Vin', 'Bouillabaisse', 'Crème Brûlée']
  },
  {
    id: 'chn',
    name: 'China',
    code: 'CHN',
    flag: '🇨🇳',
    dishCount: 52,
    description: 'Diverse cuisine with regional variations and ancient traditions',
    continent: 'Asia',
    popularDishes: ['Peking Duck', 'Kung Pao Chicken', 'Dumplings', 'Hot Pot']
  },
  {
    id: 'jpn',
    name: 'Japan',
    code: 'JPN',
    flag: '🇯🇵',
    dishCount: 31,
    description: 'Art of simplicity and seasonal ingredients',
    continent: 'Asia',
    popularDishes: ['Sushi', 'Ramen', 'Tempura', 'Miso Soup']
  },
  {
    id: 'ind',
    name: 'India',
    code: 'IND',
    flag: '🇮🇳',
    dishCount: 48,
    description: 'Rich spice traditions and diverse regional cuisines',
    continent: 'Asia',
    popularDishes: ['Curry', 'Biryani', 'Dosa', 'Naan']
  },
  {
    id: 'mex',
    name: 'Mexico',
    code: 'MEX',
    flag: '🇲🇽',
    dishCount: 29,
    description: 'Vibrant flavors and ancient culinary traditions',
    continent: 'North America',
    popularDishes: ['Tacos', 'Guacamole', 'Mole', 'Enchiladas']
  },
  {
    id: 'tha',
    name: 'Thailand',
    code: 'THA',
    flag: '🇹🇭',
    dishCount: 27,
    description: 'Perfect balance of sweet, sour, salty, and spicy',
    continent: 'Asia',
    popularDishes: ['Pad Thai', 'Tom Yum', 'Green Curry', 'Mango Sticky Rice']
  },
  {
    id: 'usa',
    name: 'United States',
    code: 'USA',
    flag: '🇺🇸',
    dishCount: 24,
    description: 'Melting pot of global cuisines and regional specialties',
    continent: 'North America',
    popularDishes: ['Hamburger', 'BBQ Ribs', 'Apple Pie', 'Clam Chowder']
  }
]

export function useCountries() {
  return useQuery({
    queryKey: ['countries'],
    queryFn: async () => {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))
      return mockCountriesData
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useCountry(countryCode: string) {
  return useQuery({
    queryKey: ['country', countryCode],
    queryFn: async () => {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 300))
      const country = mockCountriesData.find(c => c.code.toLowerCase() === countryCode.toLowerCase())
      if (!country) {
        throw new Error(`Country with code ${countryCode} not found`)
      }
      return country
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    enabled: !!countryCode,
  })
}