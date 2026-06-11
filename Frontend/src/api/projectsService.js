import axiosConfig from "./axiosConfig";

// GET /project?page&limit&projectStatus  → ProjectResponse[]
export const getProjects = async ({
  page = 0,
  limit = 10,
  projectStatus,
} = {}) => {
  const params = { page, limit };
  if (projectStatus) params.projectStatus = projectStatus;
  const { data } = await axiosConfig.get("/project", { params });
  return data;
};

// GET /project/search?page&limit&userInput  → ProjectResponse[]
export const searchProjects = async ({ page = 0, limit = 10, userInput }) => {
  const { data } = await axiosConfig.get("/project/search", {
    params: { page, limit, userInput },
  });
  return data;
};

// GET /project/{userId}  → ProjectResponse[]
export const getProjectsById = async (projectId) => {
  const { data } = await axiosConfig.get(`/project/${projectId}`);
  return data;
};

// GET /ranking  → ProjectResponse[] (top 20 más votados)
export const getMostRatedProjects = async () => {
  const { data } = await axiosConfig.get("/ranking");
  return data;
};

// POST /project (multipart: data + file opcional)  → ProjectResponse
export const createProject = async (data, file) => {
  const formData = new FormData();
  formData.append(
    "data",
    new Blob([JSON.stringify(data)], { type: "application/json" }),
  );
  if (file) formData.append("file", file);
  const { data: response } = await axiosConfig.post("/project", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response;
};

// PUT /project  → ProjectResponse
export const editProject = async (project) => {
  const { data } = await axiosConfig.put("/project", project);
  return data;
};

// DELETE /project/{userId}/{projectId}
export const deleteProject = async (userId, projectId) => {
  await axiosConfig.delete(`/project/${userId}/${projectId}`);
};

// POST /project/{userId}/{projectId} (multipart: file)  → ProjectResponse
export const updateProjectImage = async (userId, projectId, file) => {
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await axiosConfig.post(
    `/project/${userId}/${projectId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
  return data;
};
