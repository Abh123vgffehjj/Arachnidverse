// client/src/services/postService.js
import api from './api';

export const getPosts = (params) => api.get('/posts', { params }).then((r) => r.data);
export const getTrendingPosts = (limit = 6) =>
  api.get('/posts/trending', { params: { limit } }).then((r) => r.data);
export const getPostBySlug = (slug) => api.get(`/posts/${slug}`).then((r) => r.data);
export const getPostById = (id) => api.get(`/posts/id/${id}`).then((r) => r.data);
export const createPost = (data) => api.post('/posts', data).then((r) => r.data);
export const updatePost = (id, data) => api.put(`/posts/${id}`, data).then((r) => r.data);
export const deletePost = (id) => api.delete(`/posts/${id}`).then((r) => r.data);
export const toggleLikePost = (id) => api.post(`/posts/${id}/toggle-like`).then((r) => r.data);
export const toggleBookmarkPost = (id) => api.post(`/posts/${id}/bookmark`).then((r) => r.data);
