package com.example.indev.controller.transformer.mapper;

import com.example.indev.api.model.*;
import com.example.indev.domain.Post;
import com.example.indev.domain.Project;
import com.example.indev.domain.userAuth.PostType;
import com.example.indev.domain.userAuth.User;
import jakarta.transaction.Transactional;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;


@Mapper(componentModel = "spring")
public interface PostMapper {

    @Mapping(target = "user", ignore = true)
    @Mapping(target = "project", ignore = true)
    Post toPost(PostRequest postRequest);

    @Mapping(source = "project", target = "projectInfo", qualifiedByName = "toProject")
    @Mapping(source = "user", target = "userInfo", qualifiedByName = "toUser")
    @Mapping(target = "createdAt", expression = "java(mapDate(post.getCreatedAt()))")
    PostResponse toPostResponse(Post post);

    ProjectPost toProjectPost(PostResponse postResponse);


    default OffsetDateTime mapDate(LocalDateTime date) {
        return date != null ? date.atOffset(ZoneOffset.UTC) : null;
    }
    @Named("toProject")
    default PostResponseProjectInfo toProject(Project project) {
        PostResponseProjectInfo responseProjectInfo = new PostResponseProjectInfo();
        responseProjectInfo.setProjectName(project.getProjectName());
        responseProjectInfo.setProjectId(project.getId());
        List<Long> members = new ArrayList<>();
        for (User user : project.getMembers()){
            members.add(user.getId());
        }
        responseProjectInfo.setMembers(members);
        return responseProjectInfo;
    }
    @Named("toUser")
    default PostResponseUserInfo toUser(User user) {
        PostResponseUserInfo responseUserInfo = new PostResponseUserInfo();
        responseUserInfo.setUserId(user.getId());
        responseUserInfo.setUserName(user.getName());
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
