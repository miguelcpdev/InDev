package com.example.indev.service;

import com.example.indev.api.model.JoinResponse;
import com.example.indev.api.model.RequestOperation;
import java.util.List;

public interface JoinRequestService {
    JoinResponse requestToJoin(Long projectId, Long userId);
    List<JoinResponse> getRequests(Long projectId, Long userId);
    List<JoinResponse> getRequestsByUserId(Long userId);
    void handleJoinRequest(RequestOperation operation);
}
