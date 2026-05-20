package com.example.indev.controller;

import com.example.indev.api.model.UserResponse;
import com.example.indev.api.UsersApi;
import com.example.indev.controller.transformer.UserTransformer;
import com.example.indev.dto.UserODTO;
import com.example.indev.service.userAuthServices.UserService;
import com.example.indev.service.userAuthServices.UserServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;


@RestController
public class UserController implements UsersApi {
    @Autowired
    UserService userService;
    @Autowired
    UserTransformer userTransformer;

    @Override
    public ResponseEntity<UserResponse> getUserByUserId(Long userId) {
        UserODTO userODTO = userService.findByIdToDTO(userId);
        UserResponse response = userTransformer.toUserResponse(userODTO);
        return ResponseEntity.ok(response);

    }

    @Override
    public ResponseEntity<UserResponse> uploadAvatar(Long userId, MultipartFile file) {
        UserODTO response = userService.changeAvatar(userId, file);
        UserResponse userResponse = userTransformer.toUserResponse(response);
        return ResponseEntity.ok(userResponse);
    }
}
