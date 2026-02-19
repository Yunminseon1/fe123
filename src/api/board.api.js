import { request } from './http.js';

export const BoardApi = {
  createBoard: (payload) => request('/api/boards', { method: 'POST', body: payload }),
  listBoards: () => request('/api/boards'),
  getBoard: (id) => request(`/api/boards/${id}`),
  updateBoard: (id, payload) => request(`/api/boards/${id}`, { method: 'PUT', body: payload }),
  removeBoard: (id) => request(`/api/boards/${id}`, { method: 'DELETE' }),

  createPost: (payload) => request('/api/posts', { method: 'POST', body: payload }),
  listPosts: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/api/posts${q ? `?${q}` : ''}`);
  },
  getPost: (id) => request(`/api/posts/${id}`),
  updatePost: (id, payload) => request(`/api/posts/${id}`, { method: 'PUT', body: payload }),
  viewPost: (id) => request(`/api/posts/${id}/view`, { method: 'POST' }),
  removePost: (id) => request(`/api/posts/${id}`, { method: 'DELETE' }),

  createComment: (payload) => request('/api/comments', { method: 'POST', body: payload }),
  listComments: (params = {}) => {
    const q = new URLSearchParams(params).toString();
    return request(`/api/comments${q ? `?${q}` : ''}`);
  },
  updateComment: (id, payload) => request(`/api/comments/${id}`, { method: 'PUT', body: payload }),
  removeComment: (id) => request(`/api/comments/${id}`, { method: 'DELETE' }),
};
