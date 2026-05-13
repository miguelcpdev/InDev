package com.example.indev.controller.transformer;

import com.example.indev.api.model.users.ProfileProjects;
import com.example.indev.controller.transformer.mapper.ProjectMapper;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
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
}
