package com.example.indev.service;


import com.example.indev.domain.Profile;
import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.ProfileODTO;

public interface ProfileService {
    ProfileODTO getProfileByUserIdToDTO(Long userId);
    void createProfile(User user);
    ProfileODTO updateProfile(Profile profile);
}
