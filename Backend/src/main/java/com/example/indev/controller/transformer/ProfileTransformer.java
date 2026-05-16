package com.example.indev.controller.transformer;

import com.example.indev.api.model.users.ProfileResponse;
import com.example.indev.controller.transformer.mapper.ProfileMapper;
import com.example.indev.controller.transformer.mapper.UserMapper;
import com.example.indev.domain.Profile;
import com.example.indev.dto.ProfileODTO;
import com.example.indev.dto.UserODTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProfileTransformer {
    @Autowired
    ProfileMapper profileMapper;
    @Autowired
    UserMapper userMapper;

    public ProfileResponse toProfileResponse(ProfileODTO profile) {
        return profileMapper.toProfileResponse(profile);
    }

    public ProfileODTO toProfileODTO(Profile profile) {
        UserODTO userODTO = userMapper.toUserODTO(profile.getUser());
        ProfileODTO profileODTO = profileMapper.toProfileODTO(profile);
        profileODTO.setUser(userODTO);
        profileODTO.setProfileTags(profile.getProfileTagsString());
        return profileODTO;
    }


}
