export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || 'https://api.sphere-tickets.com.br'

export const API_TIMEOUT = 30000

export const API_ENDPOINTS = {
  // Auth
  login: '/auth/login',
  register: '/auth/register',
  logout: '/auth/logout',
  refreshToken: '/auth/refresh',

  // Events
  events: '/events',
  eventDetail: (id: string) => `/events/${id}`,

  // Tickets
  tickets: '/tickets',
  ticketDetail: (id: string) => `/tickets/${id}`,
  purchase: '/tickets/purchase',

  // User
  profile: '/user/profile',
  updateProfile: '/user/profile',
}
