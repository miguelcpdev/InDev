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
    private String email;
    private String accessToken;
    private RefreshToken refreshToken;
    @JsonIgnore
    private boolean isAdmin;
    @JsonProperty("isAdmin")  
    public boolean isAdmin() {
        return isAdmin;
    }
}
