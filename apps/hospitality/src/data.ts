import type { SAmenity, SStaySearchValue } from '@macmotp/sirius-ui-hospitality'

export interface HouseRoom {
  id: string
  name: string
  shortDescription: string
  description: string
  capacity: number
  bed: string
  area: string
  nightlyRate: number
  image: string
  imageAlt: string
  features: readonly SAmenity[]
}
export const houseAmenities: readonly SAmenity[] = [
  { id: 'breakfast', label: 'A slow breakfast', description: 'A fresh start to the day, included in the example rate.' },
  { id: 'bathroom', label: 'Private bathrooms', description: 'Your own space to freshen up after a day outside.' },
  { id: 'wifi', label: 'Wi-Fi throughout', description: 'Stay connected when you need to.' },
  { id: 'garden', label: 'A little garden', description: 'A quiet corner for a book, a coffee, or no plans at all.' },
]
export const rooms: readonly HouseRoom[] = [
  { id: 'garden', name: 'The Garden Room', shortDescription: 'Soft morning light, natural textures, and a view into the green.', description: 'A calm, light-filled room for two. Open the curtains slowly, take your coffee outside, and let the day find its own pace.', capacity: 2, bed: '1 double bed', area: '22 m²', nightlyRate: 105, image: '/images/garden-room.jpg', imageAlt: 'An illustrative warm, wood-lined guest room with a double bed and garden outlook.', features: [{ id: 'bath', label: 'Private bathroom' }, { id: 'air', label: 'Air conditioning' }, { id: 'wifi', label: 'Wi-Fi' }, { id: 'breakfast', label: 'Breakfast included' }] },
  { id: 'terrace', name: 'The Terrace Room', shortDescription: 'A little more room, with a comfortable place to pause together.', description: 'An easy space for a longer weekend, with room for an extra guest. Light, simple details and a place to put down your bags and settle in.', capacity: 3, bed: '1 double + 1 single bed', area: '28 m²', nightlyRate: 130, image: '/images/terrace-room.jpg', imageAlt: 'An illustrative hotel room with generous space around the bed.', features: [{ id: 'bath', label: 'Private bathroom' }, { id: 'extra', label: 'Space for 3 guests' }, { id: 'air', label: 'Air conditioning' }, { id: 'breakfast', label: 'Breakfast included' }] },
  { id: 'courtyard', name: 'The Courtyard Room', shortDescription: 'An intimate hideaway for unhurried evenings and restful nights.', description: 'A cozy room with warm details and a quieter outlook. Come back from a day exploring, close the door, and make yourself at home.', capacity: 2, bed: '1 double bed', area: '20 m²', nightlyRate: 95, image: '/images/courtyard-room.jpg', imageAlt: 'An illustrative cozy guest bedroom with warm furnishings.', features: [{ id: 'bath', label: 'Private bathroom' }, { id: 'wifi', label: 'Wi-Fi' }, { id: 'air', label: 'Air conditioning' }, { id: 'breakfast', label: 'Breakfast included' }] },
]
const exampleDate = (days: number) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 10)
export const exampleStay: SStaySearchValue = { checkIn: exampleDate(14), checkOut: exampleDate(17), adults: 2, children: 0 }
export const stayPolicy = { minimumNights: 2, maximumNights: 30 }
export const navigation = [
  { id: 'rooms', label: 'Our rooms', href: '#rooms' },
  { id: 'house', label: 'The house', href: '#home/house' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'location', label: 'Getting here', href: '#location' },
]
