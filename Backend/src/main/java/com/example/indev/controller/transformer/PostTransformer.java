package com.example.indev.controller.transformer;

import com.example.indev.api.model.posts.PostRequest;
import com.example.indev.api.model.posts.PostResponse;
import com.example.indev.api.model.projects.ProjectPost;
import com.example.indev.controller.transformer.mapper.PostMapper;
import com.example.indev.domain.Post;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class PostTransformer {
    @Autowired
    PostMapper postMapper;

    public PostResponse toPostResponse(Post post){
        return postMapper.toPostResponse(post);
    }
    public Post toPost(PostRequest postRequest){
        return postMapper.toPost(postRequest);
    }

    public List<PostResponse> toPostResponseList(List<Post> posts) {
        List<PostResponse> list = new ArrayList<>();
        if (posts == null) {
            return list;
        }
        for (Post post : posts) {
            list.add(toPostResponse(post));
        }
        return list;
    }

    public ProjectPost toProjectPost(PostResponse postResponse){
        return  postMapper.toProjectPost(postResponse);
    }
    public List<ProjectPost> toProjectPostList(List<PostResponse> postResponses) {
        List<ProjectPost> list = new ArrayList<>();
        if (postResponses == null) {
            return list;
        }
        for (PostResponse postResponse : postResponses) {
            list.add(toProjectPost(postResponse));
        }
        return list;
    }

}
