package com.example.indev.service;

import com.example.indev.domain.ProjectJoinRequest;

import java.util.List;

public interface JoinRequestService {
    ProjectJoinRequest requestToJoin(Long projectId, Long userId);
    public List<ProjectJoinRequest> getRequests(Long projectId, Long userId);
    void acceptRequest(Long requestId, Long userId);
    void rejectRequest(Long requestId, Long userId);
}
