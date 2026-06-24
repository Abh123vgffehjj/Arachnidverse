// client/src/services/commentService.js
import api from './api';

export const getCommentsForPost = (postId) =>
  api.get(`/comments/post/${postId}`).then((r) => r.data);
export const getMyComments = () => api.get('/comments/mine').then((r) => r.data);
export const createComment = (data) => api.post('/comments', data).then((r) => r.data);
export const replyToComment = (data) => api.post('/comments/reply', data).then((r) => r.data);
export const updateComment = (id, data) => api.put(`/comments/${id}`, data).then((r) => r.data);
export const deleteComment = (id) => api.delete(`/comments/${id}`).then((r) => r.data);
export const toggleLikeComment = (id) =>
  api.post(`/comments/${id}/toggle-like`).then((r) => r.data);
