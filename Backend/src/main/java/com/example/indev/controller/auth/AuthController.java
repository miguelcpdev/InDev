package com.example.indev.controller.auth;


import com.example.indev.api.AuthApi;
import com.example.indev.api.model.LoginRequest;
import com.example.indev.api.model.LoginResponse;
import com.example.indev.api.model.RefreshDto;
import com.example.indev.api.model.SignupRequest;
import com.example.indev.controller.auth.transformer.AuthTransformer;
import com.example.indev.dto.auth.LoginODTO;
import com.example.indev.service.userAuthServices.AuthService;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;


@RestController
public class AuthController implements AuthApi {
    @Autowired
    AuthTransformer authTransformer;
   @Autowired
    AuthService authService;

    @Override
    public ResponseEntity<LoginResponse> authLogin(LoginRequest loginRequest) {
        LoginODTO loginODTO = authService.login(loginRequest);
        LoginResponse response = authTransformer.toLoginResponse(loginODTO);
        ResponseCookie refreshCookie = ResponseCookie.from("refreshToken",
                        loginODTO.getRefreshToken().getToken())
                .httpOnly(true)
                .secure(true)
                .sameSite("None")
                .maxAge(7 * 24 * 60 * 60L)
                .path("/")
                .build();
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, refreshCookie.toString()).body(response);
    }

    @Override
    public ResponseEntity<Void> authLogout(String refreshToken) {
        authService.logout(refreshToken);
        ResponseCookie clearCookie = ResponseCookie.from("refreshToken", null)
                .httpOnly(true)
                .secure(true)
                .sameSite("None")
                .path("/")
                .maxAge(0)
                .sameSite("Lax")
                .build();
        return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, clearCookie.toString()).build();
    }

    @Override
    public ResponseEntity<LoginResponse> authRefresh(String refreshToken) {
       LoginODTO loginODTO = authService.refresh(refreshToken);
        LoginResponse response = authTransformer.toLoginResponse(loginODTO);
        ResponseCookie refreshCookie = ResponseCookie.from("refreshToken",
                        loginODTO.getRefreshToken().getToken())
                .httpOnly(true)
                .secure(true)
                .sameSite("None")
                .maxAge(7 * 24 * 60 * 60L)
                .path("/")
                .build();
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, refreshCookie.toString()).body(response);
    }

    @Override
    public ResponseEntity<Void> authRevoke(RefreshDto refreshDto) {
        authService.revoke(refreshDto);
        return ResponseEntity.noContent().build();
    }

    @Override
    public ResponseEntity<LoginResponse> authSignup(SignupRequest data, MultipartFile file) {
        LoginODTO loginODTO = authService.signup(data, file);
        LoginResponse response = authTransformer.toLoginResponse(loginODTO);
        ResponseCookie refreshCookie = ResponseCookie.from("refreshToken",
                        loginODTO.getRefreshToken().getToken())
                .httpOnly(true)
                .secure(true)
                .sameSite("None")
                .maxAge(7 * 24 * 60 * 60L)
                .path("/")
                .build();
        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, refreshCookie.toString()).body(response);
    }



}
