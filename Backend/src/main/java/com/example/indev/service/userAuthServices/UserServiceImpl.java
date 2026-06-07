package com.example.indev.service.userAuthServices;

import com.example.indev.controller.transformer.UserTransformer;
import com.example.indev.domain.userAuth.User;
import com.example.indev.dto.UserODTO;
import com.example.indev.exceptions.IllegalOperationException;
import com.example.indev.exceptions.UserAlreadyExistsException;
import com.example.indev.exceptions.UserMismatchException;
import com.example.indev.exceptions.UserNotFoundException;
import com.example.indev.external.SupabaseStorageService;
import com.example.indev.repository.UserRepository;
import com.example.indev.utils.FileType;
import com.example.indev.utils.FileUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Objects;

@Service
public class UserServiceImpl implements  UserService{
    @Autowired
    UserRepository userRepository;
    @Autowired
    UserTransformer userTransformer;
    @Autowired
    SupabaseStorageService supabaseStorageService;

    @Override
    public UserODTO findByIdToDTO (Long userId) throws UserNotFoundException{
        User user = findById(userId);
        return userTransformer.toUserDTO(user);
    }

    @Override
    public User findById(Long userId) throws UserNotFoundException{
        return userRepository.findById(userId).orElseThrow(()-> new UserNotFoundException(userId.toString()));
    }

    @Override
    public User findByEmail(String email) throws  UserNotFoundException{
        return  userRepository.findByEmail(email).orElseThrow(()-> new UserNotFoundException(email));
    }

    @Override
    public List<User> findAllByIdIn(List<Long> ids){
        return  userRepository.findAllByIdIn(ids);
    }
    @Override
    public User addUser(User user) throws UserAlreadyExistsException {
        if(exists(user)) throw new UserAlreadyExistsException();
        return userRepository.save(user);
    }

    @Override
    public User editUser(User user) throws UserNotFoundException{
        return userRepository.save(findById(user.getId()));
    }
    @Override
    public UserODTO changeAvatar(Long userId, MultipartFile file)  {
        User user = getAuthenticated();
        if(!user.getId().equals(userId)){
            throw new UserMismatchException(userId.toString());
        }
        FileUtils.isValid(file, FileType.AVATAR);
        String fileName = user.getEmail().trim().toLowerCase().replaceAll("[^a-z0-9]", "");
        String url = supabaseStorageService.uploadFile(file, "PROFILE_AVATARS", fileName);
        user.setAvatarUrl(url);
        userRepository.save(user);

        return userTransformer.toUserDTO(user);
     }

    @Override
    public User getAuthenticated(){
        String email = Objects.requireNonNull(SecurityContextHolder.getContext().getAuthentication()).getName();
        return findByEmail(email);
    }

    @Override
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

    private boolean exists(User user){
        return userRepository.existsByEmail(user.getEmail()) && userRepository.existsByName(user.getName());
    }
}
