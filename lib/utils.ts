import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDateTime(date: Date | string): string {
  return new Date(date).toLocaleString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371 // Radius of the earth in km
  const dLat = deg2rad(lat2 - lat1)
  const dLon = deg2rad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c // Distance in km
  return distance
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180)
}

export function formatDepth(depth: number, unit: 'metric' | 'imperial' = 'metric'): string {
  if (unit === 'imperial') {
    const feet = depth * 3.28084
    return `${feet.toFixed(1)} ft`
  }
  return `${depth.toFixed(1)} m`
}

export function formatTemperature(temp: number, unit: 'metric' | 'imperial' = 'metric'): string {
  if (unit === 'imperial') {
    const fahrenheit = (temp * 9) / 5 + 32
    return `${fahrenheit.toFixed(1)}°F`
  }
  return `${temp.toFixed(1)}°C`
}

export const diveTypes = [
  { value: 'recreational', label: 'Recreativo' },
  { value: 'technical', label: 'Técnico' },
  { value: 'deep', label: 'Profundo' },
  { value: 'wreck', label: 'Naufragio' },
  { value: 'cave', label: 'Caverna' },
  { value: 'night', label: 'Nocturno' },
  { value: 'drift', label: 'Deriva' },
  { value: 'wall', label: 'Pared' },
]

export const certificationLevels = [
  { value: 'open_water', label: 'Open Water' },
  { value: 'advanced', label: 'Advanced Open Water' },
  { value: 'rescue', label: 'Rescue Diver' },
  { value: 'divemaster', label: 'Divemaster' },
  { value: 'instructor', label: 'Instructor' },
]

export const equipmentCategories = [
  { value: 'bcd', label: 'BCD/Chaleco' },
  { value: 'regulator', label: 'Regulador' },
  { value: 'mask', label: 'Máscara' },
  { value: 'fins', label: 'Aletas' },
  { value: 'wetsuit', label: 'Traje húmedo' },
  { value: 'drysuit', label: 'Traje seco' },
  { value: 'computer', label: 'Computadora' },
  { value: 'compass', label: 'Brújula' },
  { value: 'light', label: 'Luz' },
  { value: 'knife', label: 'Cuchillo' },
  { value: 'smb', label: 'Boya de señalización' },
  { value: 'weights', label: 'Pesas' },
  { value: 'tank', label: 'Tanque' },
  { value: 'camera', label: 'Cámara' },
  { value: 'other', label: 'Otro' },
]
