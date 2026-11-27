import api from './client'

//these are the api calls for the posts page to interact with backend

export const getPosts = () => api.get('/posts').then((r) => r.data)
//to retrieve all posts
export const getLatestPosts = () => api.get('/posts/latest').then((r) => r.data)
//to retrieve the latest posts
export const getMyPosts = () => api.get('/posts/mine').then((r) => r.data)
//to retrieve the posts of the logged in user
export const getPost = (slug) => api.get(`/posts/${slug}`).then((r) => r.data)
//to retrieve a specific post by its slug
export const createPost = (values) => api.post('/posts', values).then((r) => r.data)
//to create a new post with the given values
export const updatePost = (id, values) => api.put(`/posts/${id}`, values).then((r) => r.data)
//to update an existing post with the given id and values
export const deletePost = (id) => api.delete(`/posts/${id}`).then((r) => r.data)
//to delete a post with the given id
export const votePost = (id, type) => api.post(`/posts/${id}/vote`, { type }).then((r) => r.data)
//to vote on a post with the given id and type (like or dislike)
export const getComments = (id) => api.get(`/posts/${id}/comments`).then((r) => r.data)
//to retrieve the comments for a specific post with the given id
export const addComment = (id, text) => api.post(`/posts/${id}/comments`, { text }).then((r) => r.data)
//to add a comment to a specific post with the given id and text
export const deleteComment = (id) => api.delete(`/comments/${id}`).then((r) => r.data)
//to delete a comment with the given id
export const uploadImage = (file) => {
  const form = new FormData()
  form.append('image', file)
  return api.post('/uploads', form).then((r) => r.data)
}
//to upload an image file to the server and return the response data