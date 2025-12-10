import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
}

// Events API
export const eventsAPI = {
  getAll: () => api.get('/events'),
  getById: (id) => api.get(`/events/${id}`),
  create: (eventData) => api.post('/events', eventData),
  update: (id, eventData) => api.put(`/events/${id}`, eventData),
  updateStatus: (id, statusData) => api.put(`/events/${id}/status`, statusData),
  delete: (id) => api.delete(`/events/${id}`),
}

// Announcements API
export const announcementsAPI = {
  getAll: () => api.get('/announcements'),
  getById: (id) => api.get(`/announcements/${id}`),
  create: (announcementData) => api.post('/announcements', announcementData),
  update: (id, announcementData) => api.put(`/announcements/${id}`, announcementData),
  delete: (id) => api.delete(`/announcements/${id}`),
}

// Leaderboard API
export const leaderboardAPI = {
  getAll: () => api.get('/leaderboard/all-time'),
  getByPeriod: (period) => api.get(`/leaderboard/${period}`),
}

// Chat API
export const chatAPI = {
  getGlobalMessages: () => api.get('/chat/global/messages'),
  sendGlobalMessage: (messageData) => api.post('/chat/global/send', messageData),
}

// Resource Booking API
export const resourceBookingAPI = {
  getAll: () => api.get('/resource-booking'),
  create: (bookingData) => api.post('/resource-booking', bookingData),
  update: (id, statusData) => api.put(`/resource-booking/${id}`, statusData),
  delete: (id) => api.delete(`/resource-booking/${id}`),
}

// Volunteers API
export const volunteersAPI = {
  getAll: () => api.get('/volunteers'),
  getByEvent: (eventId) => api.get(`/volunteers/event/${eventId}`),
  apply: (volunteerData) => api.post('/volunteers', volunteerData),
  updateStatus: (id, statusData) => api.put(`/volunteers/${id}`, statusData),
}

// Notifications API
export const notificationsAPI = {
  getByUser: (userId) => api.get(`/notifications/${userId}`),
  create: (notificationData) => api.post('/notifications', notificationData),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  delete: (id) => api.delete(`/notifications/${id}`),
}

// Societies API
export const societiesAPI = {
  getAll: () => api.get('/societies'),
  getById: (id) => api.get(`/societies/${id}`),
  create: (societyData) => api.post('/societies', societyData),
  update: (id, societyData) => api.put(`/societies/${id}`, societyData),
  delete: (id) => api.delete(`/societies/${id}`),
}

// Sponsors API
export const sponsorsAPI = {
  getAll: () => api.get('/sponsors'),
  create: (sponsorData) => api.post('/sponsors', sponsorData),
  update: (id, sponsorData) => api.put(`/sponsors/${id}`, sponsorData),
  delete: (id) => api.delete(`/sponsors/${id}`),
}

// User API
export const userAPI = {
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
}

export default api
