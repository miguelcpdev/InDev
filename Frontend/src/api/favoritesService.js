import axiosConfig from "./axiosConfig";

// GET /favorites/{userId}  → ProjectResponse[]
export const getFavorites = async (userId) => {
  const { data } = await axiosConfig.get(`/favorites/${userId}`);
  return data;
};

// POST /favorites/{userId}/{projectId}
export const addFavorite = async (userId, projectId) => {
  await axiosConfig.post(`/favorites/${userId}/${projectId}`);
};

// DELETE /favorites/{userId}/{projectId}
export const removeFavorite = async (userId, projectId) => {
  await axiosConfig.delete(`/favorites/${userId}/${projectId}`);
};
