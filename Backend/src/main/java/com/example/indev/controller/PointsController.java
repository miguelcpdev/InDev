package com.example.indev.controller;

import com.example.indev.api.PointsApi;
import com.example.indev.api.model.PointsRequest;
import com.example.indev.service.PointsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PointsController implements PointsApi {
    @Autowired
    PointsService pointsService;
    @Override
    public ResponseEntity<Void> addPoints(PointsRequest pointsRequest) {
        pointsService.addPoints(pointsRequest);
        return ResponseEntity.noContent().build();
    }
}
