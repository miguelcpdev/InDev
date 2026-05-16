package com.example.indev.service;

import com.example.indev.api.model.posts.PostRequest;
import com.example.indev.api.model.posts.PostResponse;
import com.example.indev.controller.transformer.PostTransformer;
import com.example.indev.domain.Post;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.PostType;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.*;
import com.example.indev.repository.PostRepository;
import com.example.indev.repository.ProjectRepository;
import com.example.indev.service.userAuthServices.UserService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
public class PostServiceImpl implements PostService {
    @Autowired
    PostRepository postRepository;
    @Autowired
    PostTransformer postTransformer;
    @Autowired
    UserService userService;
    @Autowired
    ProjectRepository projectRepository;

    @Transactional
    @Override
    public PostResponse createPost(PostRequest postRequest, Long projectId) {
        String email = Objects.requireNonNull(SecurityContextHolder.getContext().getAuthentication()).getName();
        User user = userService.findByEmail(email);
        if(!user.getId().equals( postRequest.getUser())){
            throw  new UserMismatchException(postRequest.getUser().toString());
        }

        Post post = postTransformer.toPost(postRequest);
        Project project = projectRepository.findByIdWithMembers(projectId).orElseThrow(
                ()->new ProjectNotFoundException(projectId.toString())
        );

        if (project.getMembers().stream().anyMatch(userProject-> Objects.equals(user.getId(), userProject.getId()))){
            post.setUser(user);
            post.setProject(project);
            postRepository.save(post);
            return postTransformer.toPostResponse(post);
        }
       throw new MemberNotFoundException(user.getId().toString());
    }

    @Transactional
    @Override
    public PostResponse editPost(PostRequest postRequest) throws UserNotOwnerException {
        User user = userService.getAuthenticated();
        if(!user.getId().equals( postRequest.getUser())){
            throw  new UserMismatchException(postRequest.getUser().toString());
        }

        Post updatingPost = findById(postRequest.getId());

        if(!updatingPost.getProject().getMembers().contains(user)){
            throw new MemberNotFoundException(postRequest.getUser().toString());
        }

        if (postRequest.getPostType() != null) {
            updatingPost.setPostType(PostType.valueOf(postRequest.getPostType().name()));
        }
        if (postRequest.getSubject() != null && !postRequest.getSubject().isBlank()) {
            updatingPost.setSubject(postRequest.getSubject());
        }
        if (postRequest.getDescription() != null && !postRequest.getDescription().isBlank()) {
            updatingPost.setDescription(postRequest.getDescription());
        }
        if (postRequest.getTextContent() != null && !postRequest.getTextContent().isBlank()) {
            updatingPost.setTextContent(postRequest.getTextContent());
        }
        if (postRequest.getAttachedFiles() != null && !postRequest.getAttachedFiles().isEmpty()) {
            updatingPost.setAttachedFiles(postRequest.getAttachedFiles());
        }
        postRepository.save(updatingPost);
        return postTransformer.toPostResponse(updatingPost);
    }

    @Override
    public void deletePost(Long postId, Long userId) {
        User user = userService.getAuthenticated();
        if(!user.getId().equals( userId)){
            throw  new UserMismatchException(userId.toString());
        }

        Post post = findById(postId);

        if(!post.getProject().getMembers().contains(user)){
            throw new MemberNotFoundException(user.getId().toString());
        }
        postRepository.delete(post);

    }

    @Override
    public List<PostResponse> getAllByProject(Long projectId) {
        List<Post> post = postRepository.findPostsByProjectId(projectId);
        return postTransformer.toPostResponseList(post);
    }

    private Post findById(Long postId) throws PostNotFoundException {
        return postRepository.findById(postId).orElseThrow(()-> new PostNotFoundException(postId));
    }
}
