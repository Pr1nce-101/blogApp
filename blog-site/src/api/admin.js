import api from './client'

export const getStats = () => api.get('/admin/stats').then((r) => r.data)

export const getAdminUsers = () => api.get('/admin/users').then((r) => r.data)
export const createUser = (values) => api.post('/admin/users', values).then((r) => r.data)
export const updateUser = (id, values) => api.patch(`/admin/users/${id}`, values).then((r) => r.data)
export const resetPassword = (id) => api.post(`/admin/users/${id}/reset-password`, {}).then((r) => r.data)

// used on day 8
export const getAdminPosts = () => api.get('/admin/posts').then((r) => r.data)
export const setPostStatus = (id, status) => api.patch(`/admin/posts/${id}`, { status }).then((r) => r.data)
export const deleteAdminPost = (id) => api.delete(`/admin/posts/${id}`).then((r) => r.data)