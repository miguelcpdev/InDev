import axiosConfig from "./axiosConfig";

// Solicitudes para unirse a un proyecto (Join Requests del backend).

// POST /requests/{userId}/{projectId}  → JoinResponse
export const createJoinRequest = async (userId, projectId) => {
  const { data } = await axiosConfig.post(`/requests/${userId}/${projectId}`);
  return data;
};

// GET /requests/{userId}/{projectId}  → JoinResponse[]
// (lista de solicitudes de un proyecto; userId = dueño que consulta)
export const getRequestsByProject = async (userId, projectId) => {
  const { data } = await axiosConfig.get(`/requests/${userId}/${projectId}`);
  return data;
};

export const getRequestsByUser = async (userId) => {
  const { data } = await axiosConfig.get(`/requests/${userId}`);
  return data;
};

// POST /requests  → 204  (operation: ACCEPT | REJECT)
export const handleRequest = async ({ id, userId, operation }) => {
  await axiosConfig.post("/requests", { id, userId, operation });
};
