// client/src/services/adminService.js
import api from './api';

export const getDashboardStats = () => api.get('/admin/dashboard').then((r) => r.data);
export const getAllUsers = () => api.get('/admin/users').then((r) => r.data);
export const getAllPostsAdmin = () => api.get('/admin/posts').then((r) => r.data);
export const getAllCommentsAdmin = () => api.get('/admin/comments').then((r) => r.data);
export const adminDeletePost = (id) => api.delete(`/admin/posts/${id}`).then((r) => r.data);
export const adminDeleteComment = (id) => api.delete(`/admin/comments/${id}`).then((r) => r.data);
export const toggleBanUser = (id) => api.put(`/admin/users/${id}/ban`).then((r) => r.data);
