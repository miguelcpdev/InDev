import axiosConfig from "./axiosConfig";

// GET /games  → NewGamesResponse[] ({ name, released, rating, background_image })
export const getLastGames = async () => {
  const { data } = await axiosConfig.get("/games");
  return data;
};
