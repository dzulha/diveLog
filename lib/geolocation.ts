import axios from 'axios'
import { calculateDistance } from './utils'

interface Coordinates {
  latitude: number
  longitude: number
}

interface SafetyResource {
  type: string
  name: string
  address: string
  city: string
  country: string
  phone?: string
  emergencyPhone?: string
  latitude: number
  longitude: number
  distance?: number
  hours24_7: boolean
}

export async function geocodeAddress(address: string): Promise<Coordinates | null> {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json`,
      {
        params: {
          address,
          key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
        },
      }
    )

    if (response.data.results.length > 0) {
      const location = response.data.results[0].geometry.location
      return {
        latitude: location.lat,
        longitude: location.lng,
      }
    }
    return null
  } catch (error) {
    console.error('Error geocoding address:', error)
    return null
  }
}

export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<string | null> {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json`,
      {
        params: {
          latlng: `${latitude},${longitude}`,
          key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
        },
      }
    )

    if (response.data.results.length > 0) {
      return response.data.results[0].formatted_address
    }
    return null
  } catch (error) {
    console.error('Error reverse geocoding:', error)
    return null
  }
}

export function findNearestResources(
  userLocation: Coordinates,
  resources: SafetyResource[],
  limit: number = 5
): SafetyResource[] {
  // Calculate distance for each resource
  const resourcesWithDistance = resources.map((resource) => ({
    ...resource,
    distance: calculateDistance(
      userLocation.latitude,
      userLocation.longitude,
      resource.latitude,
      resource.longitude
    ),
  }))

  // Sort by distance and return top results
  return resourcesWithDistance
    .sort((a, b) => (a.distance || 0) - (b.distance || 0))
    .slice(0, limit)
}

export async function searchNearbyPlaces(
  location: Coordinates,
  type: 'hospital' | 'pharmacy' | 'police',
  radius: number = 50000 // 50km default
): Promise<any[]> {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/nearbysearch/json`,
      {
        params: {
          location: `${location.latitude},${location.longitude}`,
          radius,
          type,
          key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
        },
      }
    )

    return response.data.results || []
  } catch (error) {
    console.error('Error searching nearby places:', error)
    return []
  }
}

// Popular diving destinations with pre-loaded coordinates
export const popularDivingDestinations = [
  { name: 'Playa del Carmen, México', latitude: 20.6296, longitude: -87.0739 },
  { name: 'Cozumel, México', latitude: 20.5083, longitude: -86.9458 },
  { name: 'Cancún, México', latitude: 21.1619, longitude: -86.8515 },
  { name: 'Cabo San Lucas, México', latitude: 22.8905, longitude: -109.9167 },
  { name: 'Great Barrier Reef, Australia', latitude: -18.2871, longitude: 147.6992 },
  { name: 'Maldivas', latitude: 3.2028, longitude: 73.2207 },
  { name: 'Bali, Indonesia', latitude: -8.3405, longitude: 115.092 },
  { name: 'Red Sea, Egipto', latitude: 27.2579, longitude: 33.8116 },
  { name: 'Galápagos, Ecuador', latitude: -0.9538, longitude: -90.9656 },
  { name: 'Palau', latitude: 7.515, longitude: 134.5825 },
]
