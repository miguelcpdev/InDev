import axiosConfig from "./axiosConfig";

// GET /users/{userId}  → UserResponse
export const getUserById = async (userId) => {
  const { data } = await axiosConfig.get(`/users/${userId}`);
  return data;
};

// POST /users/{userId} (multipart: file)  → UserResponse
export const uploadAvatar = async (userId, file) => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await axiosConfig.post(`/users/${userId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};
