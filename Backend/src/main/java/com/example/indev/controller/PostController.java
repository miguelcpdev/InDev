package com.example.indev.controller;

import com.example.indev.api.model.posts.DeletePostRequest;
import com.example.indev.api.model.posts.PostRequest;
import com.example.indev.api.model.posts.PostResponse;
import com.example.indev.api.posts.PostsApi;
import com.example.indev.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PostController implements PostsApi {
    @Autowired
    PostService postService;

    @Override
    public ResponseEntity<PostResponse> createPost(Long projectId, PostRequest postRequest) {
        PostResponse response = postService.createPost(postRequest, projectId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<Void> deletePost(DeletePostRequest deletePostRequest) {
        postService.deletePost(deletePostRequest.getPostId(), deletePostRequest.getUserId());
        return ResponseEntity.noContent().build();
    }

    @Override
    public ResponseEntity<List<PostResponse>> getPostsByProjectId(Long projectId) {
        List<PostResponse> response = postService.getAllByProject(projectId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<PostResponse> updatePost(PostRequest postRequest) {
        PostResponse response = postService.editPost(postRequest);
        return ResponseEntity.ok(response);
    }
}
