package com.example.indev.service;

import com.example.indev.api.model.PostRequest;
import com.example.indev.api.model.PostResponse;
import com.example.indev.api.model.ProjectResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface PostService {
    PostResponse createPost(PostRequest postRequest, Long projectId, List<MultipartFile> files);
    PostResponse editPost(PostRequest postRequest);
    void deletePost(Long postId, Long userId);
    List<PostResponse> getAllByProject(Long projectId);
    PostResponse updatePostFiles(Long userId, Long postId, List<MultipartFile> files);
    List<PostResponse> getPosts(String postType, Integer page, Integer limit);
    List<PostResponse> getRecommendedPosts(Integer page, Integer limit );
    PostResponse getPostById(Long postId);
    List<PostResponse> getProjectsByUserInput(Integer page, Integer limit, String userInput);

}
