package com.example.indev.controller.auth.transformer.mapper;

import com.example.indev.api.model.auth.LoginResponse;
import com.example.indev.dto.auth.LoginODTO;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface AuthMapper {
    @Mapping(source = "admin", target = "isAdmin")
    LoginResponse toLoginResponse(LoginODTO dto);
}
