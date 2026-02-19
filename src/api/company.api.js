import { request } from './http.js';

export const CompanyApi = {
  create: (payload) => request('/api/companies', { method: 'POST', body: payload }),
  get: (id) => request(`/api/companies/${id}`),
  list: () => request('/api/companies'),
  update: (id, payload) => request(`/api/companies/${id}`, { method: 'PUT', body: payload }),
  remove: (id) => request(`/api/companies/${id}`, { method: 'DELETE' }),
};
