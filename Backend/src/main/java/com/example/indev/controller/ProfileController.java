package com.example.indev.controller;

import com.example.indev.api.model.users.ProfileResponse;
import com.example.indev.api.users.ProfileApi;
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
    public ResponseEntity<ProfileResponse> getUserProfile(Long userId) {
        ProfileODTO profile = profileService.getProfileByUserIdToDTO(userId);
        ProfileResponse profileResponse = profileTransformer.toProfileResponse(profile);
        return ResponseEntity.ok(profileResponse);
    }
}
