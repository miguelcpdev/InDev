package com.example.indev.service;

import com.example.indev.api.model.posts.PostRequest;
import com.example.indev.api.model.posts.PostResponse;

import java.util.List;

public interface PostService {
    PostResponse createPost(PostRequest postRequest, Long projectId);
    PostResponse editPost(PostRequest postRequest);
    void deletePost(Long postId, Long userId);
    List<PostResponse> getAllByProject(Long projectId);
}
