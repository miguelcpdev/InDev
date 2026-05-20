package com.example.indev.service.userAuthServices;

import com.example.indev.api.model.UserResponse;
import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.UserODTO;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface UserService {
    UserODTO findByIdToDTO (Long userId);
    User findById(Long userId);
    User findByEmail(String email);
    List<User> findAllByIdIn(List<Long> ids);
    User addUser(User user);
    User editUser(User user);
    UserODTO changeAvatar(Long userId, MultipartFile file);
    User getAuthenticated();
    void usePoints(User user, Long quantity);
}
