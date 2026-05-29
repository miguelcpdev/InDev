import axiosConfig from "./axiosConfig";

// POST /points  → 204  (PointsRequest: { quantity, userId, projectId })
export const addPoints = async ({ quantity, userId, projectId }) => {
  await axiosConfig.post("/points", { quantity, userId, projectId });
};
