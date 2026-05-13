package com.example.indev.controller.auth.transformer;

import com.example.indev.api.model.auth.LoginResponse;
import com.example.indev.controller.auth.transformer.mapper.AuthMapper;
import com.example.indev.dto.auth.LoginODTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthTransformer {
    @Autowired
    AuthMapper authMapper;

    public LoginResponse toLoginResponse(LoginODTO loginODTO){
        return authMapper.toLoginResponse(loginODTO);
    }
}
