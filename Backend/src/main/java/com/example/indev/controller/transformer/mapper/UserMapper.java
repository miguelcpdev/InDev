package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.users.UserResponse;
import com.example.indev.dto.UserODTO;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserMapper {
    UserResponse toUserResponse(UserODTO dto);
    UserODTO toUserODTO(UserResponse response);

}
