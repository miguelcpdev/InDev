package com.example.indev.service;

import com.example.indev.api.model.PointsRequest;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
import com.example.indev.exceptions.IllegalOperationException;
import com.example.indev.exceptions.UserMismatchException;
import com.example.indev.service.userAuthServices.UserService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PointsServiceImplements implements PointsService {
    @Autowired
    UserService userService;
    @Autowired
    ProjectService projectService;

    @Transactional
    @Override
    public void addPoints(PointsRequest pointsRequest) {
        User user = userService.getAuthenticated();
        if (!user.getId().equals(pointsRequest.getUserId())){
            throw new UserMismatchException(pointsRequest.getUserId().toString());
        }
        Project project = projectService.findByProjectId(pointsRequest.getProjectId());
        if(project.getMembers().stream().anyMatch(u -> user.getId().equals(u.getId()))){
            throw new IllegalOperationException("Can´t add points to self projects");
        }
        userService.usePoints(user, pointsRequest.getQuantity());
        projectService.addPoints(project, pointsRequest.getQuantity());
    }
}
