package com.example.indev.domain;


import com.example.indev.exceptions.InvalidProfileTagException;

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
}
