package com.example.indev.controller;

import com.example.indev.api.model.users.UserResponse;
import com.example.indev.api.users.UsersApi;
import com.example.indev.controller.transformer.UserTransformer;
import com.example.indev.dto.UserODTO;
import com.example.indev.service.userAuthServices.UserServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
public class UserController implements UsersApi {
    @Autowired
    UserServiceImpl userServiceImpl;
    @Autowired
    UserTransformer userTransformer;

    @Override
    public ResponseEntity<UserResponse> getUserByUserId(Long userId) {
        UserODTO userODTO = userServiceImpl.findByIdToDTO(userId);
        UserResponse response = userTransformer.toUserResponse(userODTO);
        return ResponseEntity.ok(response);

    }
}
