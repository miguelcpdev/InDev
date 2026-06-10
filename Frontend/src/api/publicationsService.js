import axiosConfig from "./axiosConfig";

// Las "publicaciones" del frontend son los Posts del backend.

// GET /post?page&limit&postType  → PostResponse[]
export const getPosts = async ({ page = 0, limit = 10, postType } = {}) => {
  const params = { page, limit };
  if (postType) params.postType = postType;
  const { data } = await axiosConfig.get("/post", { params });
  return data;
};
// GET /project/search?page&limit&userInput  → ProjectResponse[]
export const searchPosts = async ({ page = 0, limit = 10, userInput }) => {
  const { data } = await axiosConfig.get("/post/search", {
    params: { page, limit, userInput },
  });
  return data;
};
// GET /post/{projectId}  → PostResponse[]
export const getPostsByProjectId = async (projectId) => {
  const { data } = await axiosConfig.get(`/post-project/${projectId}`);
  return data;
};

// GET /filtered-posts?page&limit  → PostResponse[] (recomendados según userType)
export const getRecommendedPosts = async ({ page = 0, limit = 10 } = {}) => {
  const { data } = await axiosConfig.get("/filtered-posts", {
    params: { page, limit },
  });
  return data;
};

// POST /post/{projectId} (multipart: data + files opcional)  → PostResponse
export const createPost = async (projectId, data, files = []) => {
  const formData = new FormData();
  formData.append(
    "data",
    new Blob([JSON.stringify(data)], { type: "application/json" }),
  );
  files.forEach((file) => formData.append("files", file));
  const { data: response } = await axiosConfig.post(
    `/post-project/${projectId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
  return response;
};

// PUT /post  → PostResponse
export const updatePost = async (post) => {
  const { data } = await axiosConfig.put("/post", post);
  return data;
};

// POST /post/{userId}/{postId} (multipart: files)  → PostResponse
export const updatePostFiles = async (userId, postId, files = []) => {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));
  const { data } = await axiosConfig.post(
    `/post/${userId}/${postId}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
  return data;
};

// DELETE /post/{userId}/{postId}
export const deletePost = async (userId, postId) => {
  await axiosConfig.delete(`/post/${userId}/${postId}`);
};
