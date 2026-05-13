package com.example.indev.controller.auth.transformer.mapper;

import com.example.indev.api.model.auth.LoginResponse;
import com.example.indev.dto.auth.LoginODTO;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AuthMapper {
    LoginResponse toLoginResponse(LoginODTO dto);
    LoginODTO toLoginODTO(LoginResponse response);

}
