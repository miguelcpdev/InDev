package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.posts.PostRequest;
import com.example.indev.api.model.posts.PostResponse;
import com.example.indev.api.model.posts.PostResponseUserInfo;
import com.example.indev.api.model.projects.ProjectPost;
import com.example.indev.domain.Post;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.PostType;
import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.UserODTO;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;


@Mapper(componentModel = "spring")
public interface PostMapper {

    @Mapping(target = "user", ignore = true)
    @Mapping(target = "project", ignore = true)
    Post toPost(PostRequest postRequest);

    @Mapping(source = "project", target = "project", qualifiedByName = "toProjectName")
    @Mapping(source = "user", target = "userInfo", qualifiedByName = "toUser")
    PostResponse toPostResponse(Post post);

    ProjectPost toProjectPost(PostResponse postResponse);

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
