import axiosConfig from "./axiosConfig";

export const getReviewsByGame = async (gameId) => {
  const { data } = await axiosConfig.get(`/games/${gameId}/reviews`);
  return data;
};

export const createReview = async (payload) => {
  const { data } = await axiosConfig.post("/reviews", payload);
  return data;
};
