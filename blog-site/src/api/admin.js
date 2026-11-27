import api from './client'

export const getStats = () => api.get('/admin/stats').then((r) => r.data)
//retrieve the statistics for the admin dashboard
export const getAdminUsers = () => api.get('/admin/users').then((r) => r.data)
//to retrieve the list of users for the admin dashboard
export const createUser = (values) => api.post('/admin/users', values).then((r) => r.data)
//to create a new user with the given values
export const updateUser = (id, values) => api.patch(`/admin/users/${id}`, values).then((r) => r.data)
//to update an existing user with the given id and values
export const resetPassword = (id) => api.post(`/admin/users/${id}/reset-password`, {}).then((r) => r.data)
//to reset the password for a user with the given id

export const getAdminPosts = () => api.get('/admin/posts').then((r) => r.data)
//to retrieve the list of posts made by the admin 
export const setPostStatus = (id, status) => api.patch(`/admin/posts/${id}`, { status }).then((r) => r.data)
//to update the status of a post with the given id and status (e.g., published, draft, etc.)
export const deleteAdminPost = (id) => api.delete(`/admin/posts/${id}`).then((r) => r.data)
//to delete a post with the given id