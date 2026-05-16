package com.example.indev.service;

import com.example.indev.api.model.projects.JoinResponse;
import com.example.indev.api.model.projects.RequestOperation;
import java.util.List;

public interface JoinRequestService {
    JoinResponse requestToJoin(Long projectId, Long userId);
    List<JoinResponse> getRequests(Long projectId, Long userId);
    void handleJoinRequest(RequestOperation operation);
}
