package com.example.indev.service.userAuthServices;

import com.example.indev.controller.transformer.UserTransformer;
import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.UserODTO;
import com.example.indev.exceptions.IllegalOperationException;
import com.example.indev.exceptions.UserAlreadyExistsException;
import com.example.indev.exceptions.UserNotFoundException;
import com.example.indev.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;

@Service
public class UserServiceImpl implements  UserService{
    @Autowired
    UserRepository userRepository;
    @Autowired
    UserTransformer userTransformer;

    public UserODTO findByIdToDTO (Long userId) throws UserNotFoundException{
        User user = findById(userId);
        return userTransformer.toUserDTO(user);
    }

    public User findById(Long userId) throws UserNotFoundException{
        return userRepository.findById(userId).orElseThrow(()-> new UserNotFoundException(userId.toString()));
    }

    public User findByEmail(String email) throws  UserNotFoundException{
        return  userRepository.findByEmail(email).orElseThrow(()-> new UserNotFoundException(email));
    }

    public List<User> findAllByIdIn(List<Long> ids){
        return  userRepository.findAllByIdIn(ids);
    }

    public User addUser(User user) throws UserAlreadyExistsException {
        if(existsByEmail(user.getEmail())) throw new UserAlreadyExistsException();
        return userRepository.save(user);
    }

    public User editUser(User user) throws UserNotFoundException{
        return userRepository.save(findById(user.getId()));
    }

    public void changeAvatar(Long userId, String newAvatar){
        User userEditing = findById(userId);
        userEditing.setAvatarUrl(newAvatar);
        userRepository.save(userEditing);   
     }

     public User getAuthenticated(){
        String email = Objects.requireNonNull(SecurityContextHolder.getContext().getAuthentication()).getName();
        return findByEmail(email);
     }

     public void usePoints(User user, Long quantity){
         if (quantity == null || quantity < 0) {
             throw new IllegalOperationException("Quantity must be greater than 0");
         }
         if (user.getPoints() == null || user.getPoints() < quantity) {
             throw new IllegalOperationException("Not enough points");
         }
         user.setPoints(user.getPoints()-quantity);
         userRepository.save(user);

     }

    private boolean existsByEmail(String email){
        return userRepository.existsByEmail(email);
    }
}
