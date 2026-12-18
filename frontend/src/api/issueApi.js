import api from './client';

export const createIssue = (payload) => api.post('/issues', payload).then((r) => r.data);
export const getMyIssues = (status) =>
  api.get('/issues/my', { params: status ? { status } : {} }).then((r) => r.data);
export const getAllIssues = (status) =>
  api.get('/issues/all', { params: status ? { status } : {} }).then((r) => r.data);
export const getIssueById = (id) => api.get(`/issues/${id}`).then((r) => r.data);
export const updateIssueStatus = (id, payload) =>
  api.patch(`/issues/${id}/status`, payload).then((r) => r.data);
