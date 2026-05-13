package com.example.indev.controller.transformer;

import com.example.indev.api.model.users.UserResponse;
import com.example.indev.controller.transformer.mapper.UserMapper;
import com.example.indev.dto.UserODTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserTransformer {

    @Autowired
    UserMapper userMapper;

    public UserResponse toUserResponse(UserODTO userODTO){
        return userMapper.toUserResponse(userODTO);
    }
}
