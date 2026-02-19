import { request, withSession } from './http.js';

export const AuthApi = {
  login: (email, password) => request('/api/auth/login', { method: 'POST', body: { email, password } }),
  me: (sessionId) => request('/api/auth/me', { headers: withSession(sessionId) }),
  logout: (sessionId) => request('/api/auth/logout', { method: 'POST', headers: withSession(sessionId) }),
};
