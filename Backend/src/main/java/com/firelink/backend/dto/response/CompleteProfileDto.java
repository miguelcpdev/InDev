package com.firelink.backend.dto.response;

import java.util.HashSet;
import java.util.Set;

import com.firelink.backend.dto.common.ListDto;
import com.firelink.backend.dto.common.UserDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CompleteProfileDto {
    private UserDto user;
    private Integer totalFollowers;
    private Integer totalFollowing;
    private Set<UserDto> following = new HashSet<>();
    private Set<UserDto> followers = new HashSet<>();
    private Set<ListDto> lists = new HashSet<>();
}
