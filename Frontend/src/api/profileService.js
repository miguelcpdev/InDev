import axiosConfig from "./axiosConfig";

// GET /profile/{userId}  → ProfileResponse
export const getProfile = async (userId) => {
  const { data } = await axiosConfig.get(`/profile/${userId}`);
  return data;
};

// PUT /profile/{userId}  → ProfileResponse
// body: { profileTags?: string[], bio?: string, externalUrl?: string[] }
export const updateProfile = async (userId, body) => {
  const { data } = await axiosConfig.put(`/profile/${userId}`, body);
  return data;
};
