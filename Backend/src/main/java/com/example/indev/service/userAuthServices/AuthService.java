package com.example.indev.service.userAuthServices;

import com.example.indev.api.model.LoginRequest;
import com.example.indev.api.model.RefreshDto;
import com.example.indev.api.model.SignupRequest;
import com.example.indev.dto.auth.LoginODTO;

public interface AuthService {
    LoginODTO login(LoginRequest loginRequest);
    void  logout(String refreshToken);
    LoginODTO refresh(String  refreshToken);
    void revoke(RefreshDto refreshDto);
    LoginODTO signup(SignupRequest signupRequest);
}
