import axiosConfig from "./axiosConfig";

export const getOpenCollabs = async (params = {}) => {
  const { data } = await axiosConfig.get("/api/collabs", { params });
  return data;
};

export const applyToCollab = async (collabId, payload) => {
  const { data } = await axiosConfig.post(`/api/collabs/${collabId}/applications`, payload);
  return data;
};
