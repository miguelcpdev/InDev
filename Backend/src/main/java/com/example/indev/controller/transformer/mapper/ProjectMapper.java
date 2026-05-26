package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.ProfileProjects;
import com.example.indev.api.model.ProjectRequest;
import com.example.indev.api.model.ProjectResponse;
import com.example.indev.domain.Project;
import com.example.indev.domain.ProjectStatus;
import com.example.indev.domain.userAuth.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.Collections;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@Mapper(componentModel = "spring")
public interface ProjectMapper {
    @Mapping(source = "owner", target = "owner", qualifiedByName = "userToName")
    @Mapping(source = "members", target = "members", qualifiedByName = "usersToNames")
    @Mapping(target = "createdAt", expression = "java(mapDate(project.getCreatedAt()))")
    ProfileProjects toProfileProjects(Project project);


    default OffsetDateTime mapDate(LocalDateTime date) {
        return date != null ? date.atOffset(ZoneOffset.UTC) : null;
    }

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

    @Mapping(target = "owner", ignore = true)
    @Mapping(target = "members", ignore = true)
    Project toProject(ProjectRequest projectRequest);

    @Mapping(source = "owner", target = "owner", qualifiedByName = "userToName")
    @Mapping(source = "members", target = "members", qualifiedByName = "usersToNames")
    @Mapping(source = "externalUrl", target = "externalUrl")
    @Mapping(target = "createdAt", expression = "java(mapDate(project.getCreatedAt()))")
    ProjectResponse toProjectResponse(Project project);

    default ProjectStatus map(ProjectRequest.ProjectStatusEnum status) {
        if (status == null) return null;
        return ProjectStatus.fromString(status.name());
    }

}
