import api from './client'

export const getAnnouncements = () => api.get('/announcements').then((r) => r.data)

// admin only * pretty self explanatory
export const getAllAnnouncements = () => api.get('/announcements/all').then((r) => r.data)
export const createAnnouncement = (values) => api.post('/announcements', values).then((r) => r.data)
export const updateAnnouncement = (id, values) => api.put(`/announcements/${id}`, values).then((r) => r.data)
export const deleteAnnouncement = (id) => api.delete(`/announcements/${id}`).then((r) => r.data)