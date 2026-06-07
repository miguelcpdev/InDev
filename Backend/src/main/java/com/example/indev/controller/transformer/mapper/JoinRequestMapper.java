package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.JoinResponse;
import com.example.indev.api.model.JoinResponseProjectInfo;
import com.example.indev.api.model.JoinResponseUserInfo;
import com.example.indev.domain.Project;
import com.example.indev.domain.ProjectJoinRequest;
import com.example.indev.domain.userAuth.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;

@Mapper(componentModel = "spring")
public interface JoinRequestMapper {
    @Mapping(target = "status", expression = "java(JoinResponse.StatusEnum.valueOf(request.getStatus().name()))")
    @Mapping(target = "userInfo", expression = "java(toUserInfo(request.getRequester()))")
    @Mapping(target = "projectInfo", expression = "java(toProjectInfo(request.getProject()))")
    @Mapping(target = "createdAt", expression = "java(mapDate(request.getCreatedAt()))")
    @Mapping(target = "updatedAt", expression = "java(mapDate(request.getUpdatedAt()))")
    JoinResponse toJoinResponse(ProjectJoinRequest request);

    default JoinResponseUserInfo toUserInfo(User user) {
        if (user == null) return null;
        return new JoinResponseUserInfo()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .userType(user.getUserType().toString());
    }

    default JoinResponseProjectInfo toProjectInfo(Project project) {
        if (project == null) return null;
        return new JoinResponseProjectInfo()
                .id(project.getId())
                .projectName(project.getProjectName())
                .owner(project.getOwner().getName());
    }
    default OffsetDateTime mapDate(LocalDateTime date) {
        return date != null ? date.atOffset(ZoneOffset.UTC) : null;
    }
}
