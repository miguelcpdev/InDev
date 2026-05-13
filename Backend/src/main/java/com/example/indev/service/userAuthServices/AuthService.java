package com.example.indev.service.userAuthServices;

import com.example.indev.api.model.auth.LoginRequest;
import com.example.indev.api.model.auth.RefreshDto;
import com.example.indev.api.model.auth.SignupRequest;
import com.example.indev.dto.auth.LoginODTO;

public interface AuthService {
    LoginODTO login(LoginRequest loginRequest);
    void  logout(String refreshToken);
    LoginODTO refresh(String  refreshToken);
    void revoke(RefreshDto refreshDto);
    LoginODTO signup(SignupRequest signupRequest);
}
