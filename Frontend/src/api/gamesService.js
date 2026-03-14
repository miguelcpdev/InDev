import axiosConfig from "./axiosConfig";

export const getGames = async (params = {}) => {
  const { data } = await axiosConfig.get("/games", { params });
  return data;
};

export const getGameById = async (id) => {
  const { data } = await axiosConfig.get(`/games/${id}`);
  return data;
};
