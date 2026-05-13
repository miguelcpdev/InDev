package com.example.indev.domain;


public enum ProjectStatus {
    NEW, STARTING, LATE, UPDATING, TESTING;

    public static ProjectStatus fromString(String value) {
        if (value == null) {
            return NEW;
        }
        try {
            return ProjectStatus.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException ex) {
            return  NEW;}
    }
}
