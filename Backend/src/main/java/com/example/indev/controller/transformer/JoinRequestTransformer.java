package com.example.indev.controller.transformer;

import com.example.indev.api.model.projects.JoinResponse;
import com.example.indev.controller.transformer.mapper.JoinRequestMapper;
import com.example.indev.domain.ProjectJoinRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class JoinRequestTransformer {
    @Autowired
    JoinRequestMapper joinRequestMapper;

    public JoinResponse toJoinResponse(ProjectJoinRequest projectJoinRequest) {
        return joinRequestMapper.toJoinResponse(projectJoinRequest);
    }

    public List<JoinResponse> toJoinResponseList(List<ProjectJoinRequest> projectJoinRequests) {
        List<JoinResponse> joinResponseList = new ArrayList<>();
        for (ProjectJoinRequest projectJoinRequest : projectJoinRequests) {
            joinResponseList.add(toJoinResponse(projectJoinRequest));
        }
        return joinResponseList;
    }
}
