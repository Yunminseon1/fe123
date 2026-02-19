import { request } from './http.js';

export const EmployeeApi = {
  create: (payload) => request('/api/employees', { method: 'POST', body: payload }),
  get: (id) => request(`/api/employees/${id}`),
  list: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/api/employees${q ? `?${q}` : ''}`);
  },
  update: (id, payload) => request(`/api/employees/${id}`, { method: 'PUT', body: payload }),
  remove: (id) => request(`/api/employees/${id}`, { method: 'DELETE' }),
};
