package com.example.indev.service;

import com.example.indev.api.model.PostRequest;
import com.example.indev.api.model.PostResponse;
import com.example.indev.controller.transformer.PostTransformer;
import com.example.indev.domain.Post;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.PostType;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.MemberNotFoundException;
import com.example.indev.exceptions.PostNotFoundException;
import com.example.indev.exceptions.ProjectNotFoundException;
import com.example.indev.exceptions.UserMismatchException;
import com.example.indev.external.SupabaseStorageService;
import com.example.indev.repository.PostRepository;
import com.example.indev.repository.ProjectRepository;
import com.example.indev.service.userAuthServices.UserService;
import com.example.indev.utils.FileType;
import com.example.indev.utils.FileUtils;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.UUID;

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
    @Autowired
    SupabaseStorageService supabaseStorageService;

    private static final int MAX_PAGE_SIZE = 50;

    @Transactional
    @Override
    public PostResponse createPost(PostRequest postRequest, Long projectId, List<MultipartFile> files) throws
            UserMismatchException,
            ProjectNotFoundException,
            MemberNotFoundException{
        String email = Objects.requireNonNull(SecurityContextHolder.getContext().getAuthentication()).getName();
        User user = userService.findByEmail(email);
        if(!user.getId().equals( postRequest.getUser())){
            throw  new UserMismatchException(postRequest.getUser().toString());
        }

        Post post = postTransformer.toPost(postRequest);
        Project project = projectRepository.findByIdWithMembers(projectId).orElseThrow(
                ()->new ProjectNotFoundException(projectId.toString())
        );
        if (project.getMembers().stream().noneMatch(userProject-> Objects.equals(user.getId(), userProject.getId()))){
            throw new MemberNotFoundException(user.getId().toString());
        }
        post.setUser(user);
        post.setProject(project);
        List<String> uploadedUrls = new ArrayList<>();
        if(files !=null){
            if(files.size() > 10){
                throw new IllegalArgumentException("Max 5 files allowed");
            }
            for(MultipartFile file : files){
                FileUtils.isValid(file, FileType.POST);
                String fileName =
                        UUID.randomUUID() +
                                "_" +
                                project.getId() +
                                "_" +
                                project.getProjectName().trim().toLowerCase().replaceAll("[^a-z0-9]", "");

                String url = supabaseStorageService.uploadFile(file, "POST_FILES", fileName);
                uploadedUrls.add(url);
            }
            post.getAttachedFiles().addAll(uploadedUrls);
        }
        postRepository.save(post);
        return postTransformer.toPostResponse(post);
    }

    @Transactional
    @Override
    public PostResponse editPost(PostRequest postRequest) throws UserMismatchException, MemberNotFoundException {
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
        postRepository.save(updatingPost);
        return postTransformer.toPostResponse(updatingPost);
    }

    @Override
    @Transactional
    public void deletePost(Long postId, Long userId) {
        User user = userService.getAuthenticated();
        if(!user.getId().equals( userId)){
            throw  new UserMismatchException(userId.toString());
        }

        Post post = findById(postId);

        if(!post.getProject().getMembers().contains(user)){
            throw new MemberNotFoundException(user.getId().toString());
        }

        for (String file : post.getAttachedFiles()) {
            String filename = extractFileName(file);
            supabaseStorageService.deleteFile("POST_FILES", filename);
        }

        postRepository.delete(post);

    }

    @Override
    @Transactional
    public List<PostResponse> getAllByProject(Long projectId) {
        List<Post> post = postRepository.findPostsByProjectId(projectId);
        return postTransformer.toPostResponseList(post);
    }

    @Override
    @Transactional
    public PostResponse updatePostFiles(Long userId, Long postId, List<MultipartFile> files) {
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw new UserMismatchException(userId.toString());
        }
        Post post = findById(postId);
        Project project = post.getProject();

        if(project.getMembers().stream().noneMatch(u -> user.getId().equals(u.getId()))){
            throw new MemberNotFoundException(userId.toString());
        }

        if (files == null || files.isEmpty()) {
            return postTransformer.toPostResponse(post);
        }
        if(files.size() > 10 || (post.getAttachedFiles().size() + files.size() > 10)){
            throw new IllegalArgumentException("Max 5 files allowed");
        }
        List<String> uploadedUrls = new ArrayList<>();
        for(MultipartFile file : files){
            FileUtils.isValid(file, FileType.POST);
            String filename = UUID.randomUUID() +
                    "_" +
                    project.getId() +
                    "_" +
                    project.getProjectName().trim().toLowerCase().replaceAll("[^a-z0-9]", "");
            String url = supabaseStorageService.uploadFile(file, "POST_FILES", filename);
            uploadedUrls.add(url);
        }
        post.getAttachedFiles().addAll(uploadedUrls);
        postRepository.save(post);
        return postTransformer.toPostResponse(post);
    }

    @Override
    @Transactional
    public List<PostResponse> getPosts(String postType, Integer page, Integer limit){
        int safePage = Math.max(page, 0);
        int safeLimit = Math.clamp(limit, 1 , MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(safePage, safeLimit, Sort.by("createdAt").descending());
        Page<Post> posts;
        if(postType == null || postType.isBlank()){
            posts = postRepository.findAll(pageable);
        }else{
            posts = getByPostType(postType, pageable);
        }
        return  postTransformer.toPostResponseList(posts.toList());
    }


    @Override
    @Transactional
    public List<PostResponse> getRecommendedPosts(Integer page, Integer limit ) {
        int safePage = Math.max(page, 0);
        int safeLimit = Math.clamp(limit, 1, MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(safePage, safeLimit, Sort.by("createdAt").descending());
        User user = userService.getAuthenticated();
        PostType preferredType = PostType.fromUserType(user.getUserType());
        List<Post> posts = postRepository.findAll(pageable).getContent();
        List<Post> sorted = posts.stream()
                .sorted((a, b) -> {
                    boolean aPreferred = a.getPostType() == preferredType;
                    boolean bPreferred = b.getPostType() == preferredType;

                    if (aPreferred != bPreferred) {
                        return aPreferred ? -1 : 1;
                    }
                    return b.getCreatedAt().compareTo(a.getCreatedAt());
                })
                .toList();
        return postTransformer.toPostResponseList(sorted);
    }

    @Override
    @Transactional
    public PostResponse getPostById(Long postId) {
        Post post = findById(postId);
        return postTransformer.toPostResponse(post);
    }

    @Override
    @Transactional
    public List<PostResponse> getProjectsByUserInput(Integer page, Integer limit, String userInput) {
        int safePage = Math.max(page, 0);
        int safeLimit = Math.clamp(limit, 1 , MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(safePage, safeLimit, Sort.by("createdAt").descending());
        Page<Post> posts = postRepository.findAllByUserInput(userInput, pageable);
        return postTransformer.toPostResponseList(posts.toList());

    }

    private Post findById(Long postId) throws PostNotFoundException {
        return postRepository.findById(postId).orElseThrow(()-> new PostNotFoundException(postId));
    }

    private Page<Post> getByPostType(String postType, Pageable pageable) {
        return postRepository.findAllByPostType(PostType.fromString(postType), pageable);
    }
    private String extractFileName(String url) {
        return url.substring(url.lastIndexOf("/") + 1);
    }
}
