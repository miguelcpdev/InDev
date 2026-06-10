package com.example.indev.service;

import com.example.indev.api.model.PostResponse;
import com.example.indev.api.model.ProjectPost;
import com.example.indev.api.model.ProjectRequest;
import com.example.indev.api.model.ProjectResponse;
import com.example.indev.controller.transformer.PostTransformer;
import com.example.indev.controller.transformer.ProjectTransformer;
import com.example.indev.domain.Project;
import com.example.indev.domain.ProjectStatus;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.*;
import com.example.indev.external.SupabaseStorageService;
import com.example.indev.repository.ProjectRepository;
import com.example.indev.service.userAuthServices.UserService;
import com.example.indev.utils.FileType;
import com.example.indev.utils.FileUtils;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.context.annotation.PropertySource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
@PropertySource("classpath:application.yml")
public class ProjectServiceImpl implements ProjectService {
    @Autowired
    ProjectRepository projectRepository;
    @Autowired
    PostService postService;
    @Autowired
    PostTransformer postTransformer;
    @Autowired
    UserService userService;
    @Autowired
    ProjectTransformer projectTransformer;
    @Autowired
    SupabaseStorageService supabaseStorageService;

    private static final int MAX_PAGE_SIZE = 50;


    @Override
    public List<Project> findProjectByUserId(Long userId) {
        return projectRepository.findByMemberId(userId);
    }

    @Override
    public List<ProjectResponse> findProjectsResponseByUserId(Long userId) {
        List<ProjectResponse> projectResponses = new ArrayList<>();
        List<Project> projects = findProjectByUserId(userId);
        for(Project project : projects){
            List<PostResponse> posts = postService.getAllByProject(project.getId());
            List<ProjectPost> projectPosts = postTransformer.toProjectPostList(posts);
            ProjectResponse projectResponse = projectTransformer.toProjectResponse(project);
            projectResponse.setPosts(projectPosts);
            projectResponses.add(projectResponse);
        }
        return projectResponses;
    }

    @Override
    @Transactional
    public ProjectResponse createProject(ProjectRequest projectRequest, MultipartFile file) throws UserNotFoundException{
        User owner = userService.getAuthenticated();
        if(!owner.getId().equals(projectRequest.getOwner())){
            throw new UserMismatchException(projectRequest.getOwner().toString());
        }
        Project newProject = projectTransformer.toProject(projectRequest);
        if(projectRequest.getProjectStatus() == null || projectRequest.getProjectStatus().toString().isBlank()){
            newProject.setProjectStatus(ProjectStatus.NEW);
        }
        if(file != null){
            FileUtils.isValid(file, FileType.PROJECT);
            String fileName = newProject.getProjectName().trim().toLowerCase().replaceAll("[^a-z0-9]", "");
            String url = supabaseStorageService.uploadFile(file, "PROJECT_IMAGES", fileName);
            newProject.setProjectImageUrl(url);
        }
        List<User> members = userService.findAllByIdIn(projectRequest.getMembers());
        if(!members.contains(owner)){
            members.add(owner);
        }
        newProject.setMembers(members);
        newProject.setOwner(owner);
        projectRepository.save(newProject);
        return projectTransformer.toProjectResponse(newProject);
    }

    @Override
    public Project findByProjectId(Long projectId) throws ProjectNotFoundException {
        return projectRepository.findById(projectId).orElseThrow(()-> new ProjectNotFoundException(projectId.toString()));
    }

    @Override
    @Transactional
    public ProjectResponse editProject(ProjectRequest projectRequest) {
        User user = userService.getAuthenticated();
        Project project = findByProjectId(projectRequest.getId());

        if(!Objects.equals(project.getOwner().getId(), user.getId()) ){
            throw new UserNotOwnerException(user.getId().toString());
        }
        if(!Objects.equals(user.getId(), projectRequest.getOwner())){
            throw new UserMismatchException(projectRequest.getOwner().toString());
        }
        if (projectRequest.getProjectName() != null && !projectRequest.getProjectName().isBlank()) {
            project.setProjectName(projectRequest.getProjectName());
        }
        if (projectRequest.getProjectDescription() != null && !projectRequest.getProjectDescription().isBlank()) {
            project.setProjectDescription(projectRequest.getProjectDescription());
        }
        if (projectRequest.getProjectStatus() != null) {
            project.setProjectStatus(ProjectStatus.fromString(projectRequest.getProjectStatus().toString()));
        }
        if (projectRequest.getExternalUrl() != null && !projectRequest.getExternalUrl().isEmpty()) {
            project.setExternalUrl(projectRequest.getExternalUrl());
        }
        if (projectRequest.getMembers() != null && !projectRequest.getMembers().isEmpty()) {
            List<User> members = userService.findAllByIdIn(projectRequest.getMembers());
            if (members.stream().noneMatch(u -> u.getId().equals(project.getOwner().getId()))) {
                throw new IllegalOperationException("Owner must remain in project");
            }
            project.setMembers(members);
        }
        projectRepository.save(project);
        return  projectTransformer.toProjectResponse(project);
    }

    @Override
    public ProjectResponse getProjectById(Long projectId) {
        Project project = findByProjectId(projectId);
        return  projectTransformer.toProjectResponse(project);
    }

    @Override
    public void deleteProject(Long projectId, Long userId) {
        User user = userService.getAuthenticated();
        Project project = findByProjectId(projectId);
        if(!Objects.equals(project.getOwner().getId(), user.getId()) ){
            throw new UserNotOwnerException(user.getId().toString());
        }
        if(!Objects.equals(user.getId(), userId)){
            throw new UserMismatchException(userId.toString());
        }
        if (project.getProjectImageUrl() != null){
            String filename = extractFileName(project.getProjectImageUrl());
            supabaseStorageService.deleteFile("PROJECT_IMAGES", filename);
        }
        projectRepository.delete(project);
    }

    @Override
    public void addPoints(Project project, Long quantity) {
        if (quantity == null || quantity<0){
            throw new IllegalOperationException("Quantity must be greater than 0");
        }
        project.setPoints(project.getPoints() + quantity);
        projectRepository.save(project);
    }

    @Override
    @Transactional
    @Cacheable(value = "most_rated_projects", key = "'top20'")
    public List<ProjectResponse> findMostRatedProjects() {
        List<Project> mostRatedProjects = projectRepository.findTop20ByOrderByPointsDesc();
        return projectTransformer.toProjectResponseList(mostRatedProjects);
    }

    @Override
    @Transactional
    public List<ProjectResponse> getProjects(Integer page, Integer limit, String projectStatus) {
        int safePage = Math.max(page, 0);
        int safeLimit = Math.clamp(limit, 1 , MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(safePage, safeLimit, Sort.by("createdAt").descending());
        Page<Project> projects;
        if(projectStatus == null || projectStatus.isBlank()){
            projects = projectRepository.findAll(pageable);
        }else{
            ProjectStatus status = ProjectStatus.fromString(projectStatus);
            projects = projectRepository.findAllByProjectStatus(status, pageable);
        }
        return projectTransformer.toProjectResponseList(projects.toList());
    }

    @Override
    @Transactional
    public List<ProjectResponse> getProjectsByUserInput(Integer page, Integer limit, String userInput) {
        int safePage = Math.max(page, 0);
        int safeLimit = Math.clamp(limit, 1 , MAX_PAGE_SIZE);
        Pageable pageable = PageRequest.of(safePage, safeLimit, Sort.by("createdAt").descending());
        Page<Project> projects = projectRepository.findAllByUserInput(userInput, pageable);
        return projectTransformer.toProjectResponseList(projects.toList());
    }

    @Override
    @Transactional
    public ProjectResponse updateProjectImage(Long projectId, Long userId, MultipartFile file){
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw new UserMismatchException(userId.toString());
        }
        Project project = findByProjectId(projectId);
        if(!project.getOwner().getId().equals(userId)){
            throw new UserNotOwnerException(userId.toString());
        }
        FileUtils.isValid(file, FileType.PROJECT);
        String filename = project.getProjectName().trim().toLowerCase().replaceAll("[^a-z0-9]", "");
        String url = supabaseStorageService.uploadFile(file, "PROJECT_IMAGES", filename);
        project.setProjectImageUrl(url);
        projectRepository.save(project);
        return projectTransformer.toProjectResponse(project);
    }

    private String extractFileName(String url) {
        return url.substring(url.lastIndexOf("/") + 1);
    }

}
