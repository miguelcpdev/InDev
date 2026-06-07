package com.example.indev.service.userAuthServices;


import com.example.indev.api.model.LoginRequest;
import com.example.indev.api.model.RefreshDto;
import com.example.indev.api.model.SignupRequest;
import com.example.indev.domain.userAuth.RefreshToken;
import com.example.indev.domain.userAuth.User;
import com.example.indev.domain.userAuth.UserType;
import com.example.indev.dto.auth.LoginODTO;
import com.example.indev.exceptions.RefreshTokenInvalidException;
import com.example.indev.external.SupabaseStorageService;
import com.example.indev.service.ProfileService;
import com.example.indev.utils.FileType;
import com.example.indev.utils.FileUtils;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.PropertySource;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@Slf4j
@RequiredArgsConstructor
@PropertySource("classpath:application.yml")
public class AuthServiceImplements implements  AuthService{
    @Value("${spring.auth.default_avatar_url}")
    private String DEFAULT_AVATAR_URL;
    @Autowired
    AuthenticationManager authenticationManager;
    @Autowired
    JwtService jwtService;
    @Autowired
    RefreshTokenService refreshTokenService;
    @Autowired
    UserService userService;
    @Autowired
    ProfileService profileService;
    @Autowired
    PasswordEncoder passwordEncoder;
    @Autowired
    SupabaseStorageService supabaseStorageService;

    @Override
    public LoginODTO login(LoginRequest loginRequest) {
        User user = userService.findByEmail(loginRequest.getEmail());
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));
        String accessToken = jwtService.generateAccessToken(user);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(user);
        return new LoginODTO(user.getId(), user.getName(), user.getEmail(), accessToken,user.getAvatarUrl(), refreshToken, user.getRoles().contains("ADMIN"));
    }

    @Override
    public void logout(String refreshToken) {
        if (refreshToken != null) {
            refreshTokenService.revokeToken(refreshToken);
        }
    }

    @Override
    public LoginODTO refresh(String refreshToken) {
        if(refreshToken == null){
            throw new RefreshTokenInvalidException();
        }
        refreshTokenService.validateRefreshToken(refreshToken);
        String email = refreshTokenService.findEmailByToken(refreshToken);
        User user = userService.findByEmail(email);
        String newAccessToken = jwtService.generateAccessToken(user);
        RefreshToken newRefreshToken = refreshTokenService.createRefreshToken(user);
        return new LoginODTO(
                user.getId(),
                user.getName(),
                user.getEmail(),
                newAccessToken,
                user.getAvatarUrl(),
                newRefreshToken,
                user.getRoles().contains("ADMIN")
        );
    }

    @Override
    public void revoke(RefreshDto refreshDto) {
        refreshTokenService.revokeToken(refreshDto.getRefreshToken());
    }

    @Transactional
    @Override
    public LoginODTO signup(SignupRequest signupRequest, MultipartFile file){
        User user = new User();
        user.setName(signupRequest.getName());
        user.setEmail(signupRequest.getEmail());
        user.setPassword(passwordEncoder.encode(signupRequest.getPassword()));
        user.getRoles().add("USER");
        if(file != null ){
            FileUtils.isValid(file, FileType.AVATAR);
            String fileName = user.getEmail().trim().toLowerCase().replaceAll("[^a-z0-9]", "");
            String url = supabaseStorageService.uploadFile(file, "PROFILE_AVATARS", fileName);
            user.setAvatarUrl(url);
        }else {
            user.setAvatarUrl(DEFAULT_AVATAR_URL);
        }
        UserType userType = UserType.fromString(signupRequest.getUserType().toString());
        user.setUserType(userType);
        User savedUser = userService.addUser(user);
        profileService.createProfile(savedUser);
        String accessToken = jwtService.generateAccessToken(savedUser);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(savedUser);
        return new LoginODTO(savedUser.getId(), savedUser.getName(), savedUser.getEmail(), accessToken, user.getAvatarUrl() ,refreshToken, savedUser.getRoles().contains("ADMIN"));

    }
}
