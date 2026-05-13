package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.users.ProfileResponse;
import com.example.indev.domain.Profile;
import com.example.indev.dto.ProfileODTO;
import org.mapstruct.Mapper;


@Mapper(componentModel = "spring")
public interface ProfileMapper {
    ProfileResponse toProfileResponse(ProfileODTO profileDto);
    ProfileODTO toProfileODTO(ProfileResponse response);
    Profile toProfile(ProfileODTO profileDto);
    ProfileODTO toProfileODTO(Profile profile);
}
