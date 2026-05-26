package com.example.indev.controller;

import com.example.indev.api.model.ProfileRequest;
import com.example.indev.api.model.ProfileResponse;
import com.example.indev.api.ProfileApi;
import com.example.indev.controller.transformer.ProfileTransformer;
import com.example.indev.dto.ProfileODTO;
import com.example.indev.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ProfileController implements ProfileApi{
    @Autowired
    ProfileService profileService;
    @Autowired
    ProfileTransformer profileTransformer;

    @Override
    public ResponseEntity<ProfileResponse> editUserProfile(Long userId, ProfileRequest profileRequest) {
        ProfileODTO profileODTO = profileService.updateProfile(userId, profileRequest);
        ProfileResponse response = profileTransformer.toProfileResponse(profileODTO);
        return ResponseEntity.ok(response);
    }

    @Override
    public ResponseEntity<ProfileResponse> getUserProfile(Long userId) {
        ProfileODTO profile = profileService.getProfileByUserIdToDTO(userId);
        ProfileResponse profileResponse = profileTransformer.toProfileResponse(profile);
        return ResponseEntity.ok(profileResponse);
    }
}
