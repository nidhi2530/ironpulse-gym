import { API_ENDPOINTS } from '../config/api.js';
import { api } from './apiClient.js';

export const userService = Object.freeze({
  listMembers: () => api.get(API_ENDPOINTS.members),
  createMember: (member) => api.post(API_ENDPOINTS.members, member),
  updateMember: (id, changes) => api.patch(`${API_ENDPOINTS.members}/${encodeURIComponent(id)}`, changes),
  deleteMember: (id) => api.delete(`${API_ENDPOINTS.members}/${encodeURIComponent(id)}`),
});
