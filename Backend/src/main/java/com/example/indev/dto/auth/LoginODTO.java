package com.example.indev.dto.auth;

import com.example.indev.domain.userAuth.RefreshToken;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginODTO {
    private Long id;
    private String name;
    private String email;
    private String accessToken;
    private String avatarUrl;
    private RefreshToken refreshToken;
    @JsonProperty("isAdmin")
    private boolean isAdmin;
}
