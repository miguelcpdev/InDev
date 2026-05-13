package com.example.indev.service;

import com.example.indev.api.model.projects.ProjectRequest;
import com.example.indev.api.model.users.ProfileProjects;
import com.example.indev.controller.transformer.ProjectTransformer;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
import com.example.indev.repository.ProjectRepository;
import com.example.indev.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;

public class ProjectServiceImpl implements ProjectService {
    @Autowired
    ProjectRepository projectRepository;
    @Autowired
    UserRepository userRepository;
    @Autowired
    ProjectTransformer projectTransformer;
    
    private List<Project> findProjecstByUserId(Long userId) {
        return projectRepository.findByMembersId(userId);
    }
    @Override
    public List<ProfileProjects> findProfileProjectsByUserId(Long userId) {
        List<Project> projects = findProjecstByUserId(userId);
        return projectTransformer.toProfileProjectsList(projects);
    }

    @Override
    @Transactional
    public Project createProject(ProjectRequest projectRequest) {//Cambiar al objeto de entrada del controller
        Project newProject = new Project();
        List<User> members = userRepository.findAllByName(projectRequest.getMembers());
        for (User member : members) {
            newProject.getMembers().add(member);
        }
        return projectRepository.save(newProject);
    }
}
