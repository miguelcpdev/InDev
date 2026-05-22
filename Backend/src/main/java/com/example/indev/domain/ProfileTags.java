package com.example.indev.domain;


import com.example.indev.api.model.ProfileRequest;
import com.example.indev.exceptions.InvalidProfileTagException;

import java.util.ArrayList;
import java.util.List;

public enum ProfileTags {
    PROJECT_LEADER, JUNIOR_DEVELOPER, SENIOR_DEVELOPER, CONCEPT_ARTIST, LEAD_ARTIST, GAME_DESIGNER, SOUND_DESIGNER, TESTER;

    public static ProfileTags fromString(String value) {
        if (value == null) {
            throw new InvalidProfileTagException(value);
        }
        try {
            return ProfileTags.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new InvalidProfileTagException(value);
        }
    }

    public static  List<ProfileTags> fromProfileTagsEnum (List<ProfileRequest.ProfileTagsEnum> profileTagsEnums){
        List<ProfileTags> profileTags = new ArrayList<>();
        for(ProfileRequest.ProfileTagsEnum profileTagsEnum: profileTagsEnums){
            profileTags.add(fromString(profileTagsEnum.toString()));
        }
        return profileTags;
    }
}
