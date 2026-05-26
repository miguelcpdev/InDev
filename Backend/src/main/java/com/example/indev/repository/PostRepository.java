package com.example.indev.repository;

import com.example.indev.domain.Post;
import com.example.indev.domain.userAuth.PostType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface PostRepository extends JpaRepository<Post, Long> {
    @Query("SELECT p FROM Post p WHERE p.project.id = :projectId")
    List<Post> findPostsByProjectId(@Param("projectId") Long projectId);
    Page<Post> findAllByPostType(PostType postType, Pageable pageable);
}
