import type { SImageGalleryItem } from '@macmotp/sirius-ui-vue'
import { rooms } from './data'
export const photoCategories = [
  { id: 'all', label: 'All photos' }, { id: 'rooms', label: 'Our rooms' }, { id: 'house', label: 'At the house' }, { id: 'outdoors', label: 'Outside, slowly' },
] as const
export type PhotoCategory = typeof photoCategories[number]['id']
export interface HousePhoto extends SImageGalleryItem { category: Exclude<PhotoCategory, 'all'> }
export const housePhotos: readonly HousePhoto[] = [
  ...rooms.map(room => ({ id: `room-${room.id}`, src: room.image, alt: room.imageAlt, label: room.name, caption: 'Illustrative room photography for the fictional Acme House.', category: 'rooms' as const, width: 1600, height: 1067 })),
  { id: 'breakfast', src: '/images/breakfast.jpg', alt: 'Toast topped with a fried egg, alongside grilled tomato and greens.', label: 'Breakfast, without the hurry', caption: 'A little inspiration for the start of the day. Illustrative photography.', category: 'house', width: 1600, height: 1067 },
  { id: 'coast', src: '/images/coast.jpg', alt: 'An open stretch of water with waves moving towards the shore.', label: 'A little time by the water', caption: 'An illustrative coastal setting, rather than a view from an actual property.', category: 'outdoors', width: 1600, height: 1067 },
]
export function photosForCategory(category: PhotoCategory): readonly HousePhoto[] { return category === 'all' ? housePhotos : housePhotos.filter(photo => photo.category === category) }
