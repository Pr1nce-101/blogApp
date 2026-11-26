import api from './client'

export const getPosts = () => api.get('/posts').then((r) => r.data)
export const getLatestPosts = () => api.get('/posts/latest').then((r) => r.data)
export const getMyPosts = () => api.get('/posts/mine').then((r) => r.data)
export const getPost = (slug) => api.get(`/posts/${slug}`).then((r) => r.data)
export const createPost = (values) => api.post('/posts', values).then((r) => r.data)
export const updatePost = (id, values) => api.put(`/posts/${id}`, values).then((r) => r.data)
export const deletePost = (id) => api.delete(`/posts/${id}`).then((r) => r.data)
export const votePost = (id, type) => api.post(`/posts/${id}/vote`, { type }).then((r) => r.data)
export const getComments = (id) => api.get(`/posts/${id}/comments`).then((r) => r.data)
export const addComment = (id, text) => api.post(`/posts/${id}/comments`, { text }).then((r) => r.data)
export const deleteComment = (id) => api.delete(`/comments/${id}`).then((r) => r.data)
export const uploadImage = (file) => {
  const form = new FormData()
  form.append('image', file)
  return api.post('/uploads', form).then((r) => r.data)
}