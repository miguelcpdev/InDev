package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.users.ProfileProjects;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface ProjectMapper {
    @Mapping(source = "owner", target = "owner", qualifiedByName = "userToName")
    @Mapping(source = "members", target = "members", qualifiedByName = "usersToNames")
    ProfileProjects toProfileProjects(Project project);

    @Named("userToName")
    default String userToName(User user) {
        return user == null ? null : user.getName();
    }

    @Named("usersToNames")
    default List<String> usersToNames(List<User> users) {
        if (users == null) return Collections.emptyList();
        return users.stream()
                .filter(Objects::nonNull)
                .map(User::getName)
                .collect(Collectors.toList());
    }
}
