package com.firelink.backend.dto.response;

import com.firelink.backend.dto.common.UserDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class LoginResponseDto {
    private UserDto user;
    private String accessToken;
    private String refreshToken;

}
