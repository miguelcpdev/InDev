import axiosConfig from "./axiosConfig";

export const getPublicationsByProject = async (projectId) => {
  const { data } = await axiosConfig.get(`/api/projects/${projectId}/publications`);
  return data;
};

export const createPublication = async (projectId, payload) => {
  const { data } = await axiosConfig.post(`/api/projects/${projectId}/publications`, payload);
  return data;
};
