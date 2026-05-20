package com.example.indev.service.userAuthServices;

import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.UserODTO;

import java.util.List;

public interface UserService {
    UserODTO findByIdToDTO (Long userId);
    User findById(Long userId);
    User findByEmail(String email);
    List<User> findAllByIdIn(List<Long> ids);
    User addUser(User user);
    User editUser(User user);
    void changeAvatar(Long userId, String newAvatar);
    User getAuthenticated();
    void usePoints(User user, Long quantity);
}
