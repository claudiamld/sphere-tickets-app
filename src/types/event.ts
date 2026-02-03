export type TicketStatus = 'pending' | 'confirmed' | 'used' | 'cancelled'

export interface Event {
  id: string
  name: string
  description: string
  date: string
  location: string
  imageUrl?: string
  price: number
  availableTickets: number
  category: string
}

export interface Ticket {
  id: string
  eventId: string
  userId: string
  status: TicketStatus
  purchaseDate: string
  qrCode: string
  price: number
}

export interface EventDetail extends Event {
  longDescription: string
  terms: string
  organizer: string
  contact: string
}
