package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.PostRequest;
import com.example.indev.api.model.PostResponse;
import com.example.indev.api.model.PostResponseUserInfo;
import com.example.indev.api.model.ProjectPost;
import com.example.indev.domain.Post;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.PostType;
import com.example.indev.domain.userAuth.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;


@Mapper(componentModel = "spring")
public interface PostMapper {

    @Mapping(target = "user", ignore = true)
    @Mapping(target = "project", ignore = true)
    Post toPost(PostRequest postRequest);

    @Mapping(source = "project", target = "project", qualifiedByName = "toProjectName")
    @Mapping(source = "user", target = "userInfo", qualifiedByName = "toUser")
    @Mapping(target = "createdAt", expression = "java(mapDate(post.getCreatedAt()))")
    PostResponse toPostResponse(Post post);

    ProjectPost toProjectPost(PostResponse postResponse);


    default OffsetDateTime mapDate(LocalDateTime date) {
        return date != null ? date.atOffset(ZoneOffset.UTC) : null;
    }
    @Named("toProjectName")
    default String toProjectName(Project project) {
        return project.getProjectName();
    }
    @Named("toUser")
    default PostResponseUserInfo toUser(User user) {
        PostResponseUserInfo responseUserInfo = new PostResponseUserInfo();
        responseUserInfo.setId(user.getId());
        responseUserInfo.setName(user.getName());
        return responseUserInfo;
    }

    default PostType map(PostRequest.PostTypeEnum type) {
        if (type == null) return null;
        return PostType.valueOf(type.name());
    }
    default PostResponse.PostTypeEnum map(PostType type) {
        if (type == null) return null;
        return PostResponse.PostTypeEnum.valueOf(type.name());
    }
}
