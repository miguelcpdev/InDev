package com.example.indev.service.userAuthServices;

import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.UserODTO;
import com.example.indev.exceptions.UserAlreadyExistsException;
import com.example.indev.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    
    @Autowired
    UserRepository userRepository;

    public UserODTO findByEmailToDTO (String email) throws UsernameNotFoundException{
        User user = findByEmail(email);
        return new UserODTO(user.getName(), user.getEmail(), user.getPoints(), user.getAvatarUrl(), user.getUserType());
    }

    public User findByEmail(String email) throws UsernameNotFoundException{
        return userRepository.findByEmail(email).orElseThrow(()-> new UsernameNotFoundException(email));
    }
    public boolean existsByEmail(String email){
        return userRepository.existsByEmail(email);
    }

    public User addUser(User user) throws UserAlreadyExistsException {
        if(existsByEmail(user.getEmail())) throw new UserAlreadyExistsException();
        return userRepository.save(user);
    }

    public User editUser(User user) throws UsernameNotFoundException{
        return userRepository.save(findByEmail(user.getEmail()));
    }

    public void changeAvatar(String email, String newAvatar){
        User userEditing = findByEmail(email);
        userEditing.setAvatarUrl(newAvatar);
        userRepository.save(userEditing);   
     }

}
