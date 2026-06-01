package com.example.indev.controller;

import com.example.indev.api.model.JoinResponse;
import com.example.indev.api.model.RequestOperation;
import com.example.indev.api.RequestsApi;
import com.example.indev.service.JoinRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class JoinRequestController implements RequestsApi{
    @Autowired
    JoinRequestService joinRequestService;
    @Override
    public ResponseEntity<JoinResponse> createJoinRequest(Long userId, Long projectId) {
        JoinResponse response = joinRequestService.requestToJoin(projectId,userId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<JoinResponse>> getRequests(Long projectId, Long userId) {
        List<JoinResponse> response = joinRequestService.getRequests(projectId,userId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<List<JoinResponse>> getRequestsByUser(Long userId) {
        List<JoinResponse> response = joinRequestService.getRequestsByUserId(userId);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<Void> handleRequest(RequestOperation requestOperation) {
        joinRequestService.handleJoinRequest(requestOperation);
        return ResponseEntity.noContent().build();
    }
}
