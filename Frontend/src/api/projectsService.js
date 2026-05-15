import axiosConfig from "./axiosConfig";

export const getProjects = async (params = {}) => {
  const { data } = await axiosConfig.get("/api/projects", { params });
  return data;
};

export const getProjectById = async (id) => {
  const { data } = await axiosConfig.get(`/api/projects/${id}`);
  return data;
};

export const followProject = async (id) => {
  const { data } = await axiosConfig.post(`/api/projects/${id}/follow`);
  return data;
};

export const voteProject = async (id) => {
  const { data } = await axiosConfig.post(`/api/projects/${id}/vote`);
  return data;
};
