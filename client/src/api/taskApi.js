import axiosClient from './axiosClient';

/**
 * Thin API layer around the /tasks endpoints. Components and hooks
 * never call axios directly — everything funnels through here so the
 * request shape only has to change in one place.
 */
export const taskApi = {
  getAll: async (params = {}) => {
    const { data } = await axiosClient.get('/tasks', { params });
    return data;
  },

  getOne: async (id) => {
    const { data } = await axiosClient.get(`/tasks/${id}`);
    return data;
  },

  create: async (payload) => {
    const { data } = await axiosClient.post('/tasks', payload);
    return data;
  },

  update: async (id, payload) => {
    const { data } = await axiosClient.patch(`/tasks/${id}`, payload);
    return data;
  },

  remove: async (id) => {
    const { data } = await axiosClient.delete(`/tasks/${id}`);
    return data;
  },
};
