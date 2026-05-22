package com.example.indev.service;

import com.example.indev.api.model.ProfileProjects;
import com.example.indev.api.model.ProfileRequest;
import com.example.indev.controller.transformer.ProfileTransformer;
import com.example.indev.controller.transformer.ProjectTransformer;
import com.example.indev.controller.transformer.UserTransformer;
import com.example.indev.domain.Profile;
import com.example.indev.domain.ProfileTags;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.ProfileODTO;
import com.example.indev.exceptions.UserMismatchException;
import com.example.indev.exceptions.UserNotFoundException;
import com.example.indev.repository.ProfileRepository;
import com.example.indev.service.userAuthServices.UserService;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProfileServiceImpl implements ProfileService {
    @Autowired
    ProfileRepository profileRepository;
    @Autowired
    UserService userService;
    @Autowired
    UserTransformer userTransformer;
    @Autowired
    ProfileTransformer profileTransformer;
    @Autowired
    ProjectTransformer projectTransformer;
    @Autowired
    ProjectService projectService;

    @Override
    public ProfileODTO getProfileByUserIdToDTO (Long userId) {
        Profile profile = getProfileByUserId(userId);
        ProfileODTO profileODTO = profileTransformer.toProfileODTO(profile);
        List<Project> projectResponse = projectService.findProjectByUserId(userId);
        List<ProfileProjects> profileProjects = projectTransformer.toProfileProjectsList(projectResponse);
        if(!profileProjects.isEmpty()) {
            profileODTO.setProjects(profileProjects);
        }
        return profileODTO;

    }
    @Override
    public void createProfile(User user) {
        Profile profile = new Profile();
        profile.setUser(user);
        profileRepository.save(profile);
        profileTransformer.toProfileODTO(profile);
    }

    @Override
    @Transactional
    public ProfileODTO updateProfile(Long userId, ProfileRequest profileRequest) {
        User user = userService.getAuthenticated();
        if(!user.getId().equals(userId)){
            throw new UserMismatchException(userId.toString());
        }
        Profile profile = getProfileByUserId(user.getId());
        if(!profileRequest.getProfileTags().isEmpty()){
            profile.setProfileTags(ProfileTags.fromProfileTagsEnum(profileRequest.getProfileTags()));
        }
        if(profileRequest.getBio() != null || !profileRequest.getBio().isBlank()){
            profile.setBio(profileRequest.getBio());
        }
        profile.setExternalUrl(profileRequest.getExternalUrl());
        profileRepository.save(profile);
        return profileTransformer.toProfileODTO(profile);
    }

    private Profile getProfileByUserId(Long userId) {
        return  profileRepository.findByUserId(userId).orElseThrow(UserNotFoundException::new);
    }
}
