import { rooms } from './data'
export function resolveDestination(destination: string) {
  const [page, id] = destination.split('/')
  if (page === 'room' || page === 'enquire') {
    const room = rooms.find(room => room.id === id)
    return room ? { page, title: page === 'room' ? room.name : `Enquire · ${room.name}`, current: 'rooms', room, anchor: undefined } : { page: 'rooms', title: 'Our rooms', current: 'rooms', room: undefined, anchor: undefined }
  }
  if (page === 'gallery') return { page: 'gallery', title: 'The house in pictures', current: 'gallery', room: undefined, anchor: undefined }
  if (page === 'location') return { page: 'location', title: 'Around here & getting here', current: 'location', room: undefined, anchor: ['arrival', 'access'].includes(id) ? `location/${id}` : undefined }
  if (page === 'rooms') return { page: 'rooms', title: 'Our rooms', current: 'rooms', room: undefined, anchor: undefined }
  const anchor = page === 'home' && ['house', 'location'].includes(id) ? `home/${id}` : undefined
  return { page: 'home', title: 'A little space to slow down', current: anchor ? id : 'home', room: undefined, anchor }
}
