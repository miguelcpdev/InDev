package com.example.indev.controller.transformer;

import com.example.indev.api.model.projects.ProjectRequest;
import com.example.indev.api.model.projects.ProjectResponse;
import com.example.indev.api.model.users.ProfileProjects;
import com.example.indev.controller.transformer.mapper.ProjectMapper;
import com.example.indev.domain.Project;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProjectTransformer {
    @Autowired
    ProjectMapper projectMapper;

    public List<ProfileProjects> toProfileProjectsList(List<Project> projects) {
        List<ProfileProjects> list = new ArrayList<>();
        if (projects == null) {
            return list;
        }
        for (Project project : projects) {
            list.add(projectMapper.toProfileProjects(project));
        }
        return list;
    }
    public List<ProjectResponse> toProjectResponseList(List<Project> projects) {
        List<ProjectResponse> list = new ArrayList<>();
        if (projects == null) {
            return list;
        }
        for (Project project : projects) {
            list.add(toProjectResponse(project));
        }
        return list;
    }

    public ProjectResponse toProjectResponse(Project project){
        return projectMapper.toProjectResponse(project);
    }

    public  Project toProject(ProjectRequest projectRequest){
        return  projectMapper.toProject(projectRequest);
    }





}
