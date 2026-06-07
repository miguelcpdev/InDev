package com.example.indev.controller;

import com.example.indev.api.PostsApi;
import com.example.indev.api.model.PostRequest;
import com.example.indev.api.model.PostResponse;
import com.example.indev.domain.Post;
import com.example.indev.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
public class PostController implements PostsApi {
    @Autowired
    PostService postService;

    @Override
    public ResponseEntity<PostResponse> createPost(Long projectId, PostRequest data, List<MultipartFile> files) {
        PostResponse response = postService.createPost(data, projectId, files);
        return ResponseEntity.ok(response);

    }

    @Override
    public ResponseEntity<Void> deletePost(Long userId, Long postId) {
        postService.deletePost(postId, userId);
        return ResponseEntity.noContent().build();
    }

    @Override
    public ResponseEntity<PostResponse> getPostById(Long postId) {
        PostResponse postResponse = postService.getPostById(postId);
        return ResponseEntity.ok(postResponse);
    }

    @Override
    public ResponseEntity<List<PostResponse>> getPosts(Integer page, Integer limit, String postType) {
        List<PostResponse> responses = postService.getPosts(postType, page, limit);
        return ResponseEntity.ok(responses);
    }


    @Override
    public ResponseEntity<List<PostResponse>> getPostsByProjectId(Long projectId) {
        List<PostResponse> response = postService.getAllByProject(projectId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<PostResponse>> getPostsByUserInput(Integer page, Integer limit, String userInput) {
        List<PostResponse> response = postService.getProjectsByUserInput(page, limit, userInput);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<PostResponse>> getRecommendedPosts(Integer page, Integer limit) {
        List<PostResponse> response = postService.getRecommendedPosts(page, limit);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<PostResponse> updatePost(PostRequest postRequest) {
        PostResponse response = postService.editPost(postRequest);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<PostResponse> updatePostFiles(Long userId, Long postId, List<MultipartFile> files) {
        PostResponse response = postService.updatePostFiles(userId, postId, files);
        return ResponseEntity.ok(response);
    }


}
