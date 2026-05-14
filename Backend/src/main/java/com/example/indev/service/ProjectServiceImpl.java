package com.example.indev.service;

import com.example.indev.api.model.posts.PostResponse;
import com.example.indev.api.model.projects.ProjectPost;
import com.example.indev.api.model.projects.ProjectRequest;
import com.example.indev.api.model.projects.ProjectResponse;
import com.example.indev.controller.transformer.PostTransformer;
import com.example.indev.controller.transformer.ProjectTransformer;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.ProjectNotFoundException;
import com.example.indev.exceptions.UserNotFoundException;
import com.example.indev.exceptions.UserNotOwnerException;
import com.example.indev.repository.ProjectRepository;
import com.example.indev.service.userAuthServices.UserService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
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
    public ProjectResponse createProject(ProjectRequest projectRequest) throws UserNotFoundException {//Cambiar al objeto de entrada del controller
        Project newProject = projectTransformer.toProject(projectRequest);
        List<User> members = userService.findAllByIdIn(projectRequest.getMembers());
        User owner = userService.findById(projectRequest.getOwner());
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
    public void deleteProject(Long projectId, Long userId) {
        Project project = findByProjectId(projectId);
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userService.findByEmail(email);
        if(!Objects.equals(project.getOwner().getId(), user.getId()) ){
            throw new UserNotOwnerException(userId.toString());
        }
        if(!Objects.equals(user.getId(), userId)){
            throw new UserNotOwnerException(userId.toString());
        }
        projectRepository.delete(project);
    }


}
