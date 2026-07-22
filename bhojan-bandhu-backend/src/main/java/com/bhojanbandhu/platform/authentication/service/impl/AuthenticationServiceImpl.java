package com.bhojanbandhu.platform.authentication.service.impl;

import com.bhojanbandhu.platform.authentication.dto.request.LoginRequest;
import com.bhojanbandhu.platform.authentication.dto.request.RegisterRequest;
import com.bhojanbandhu.platform.authentication.dto.response.AuthenticationResponse;
import com.bhojanbandhu.platform.authentication.entity.RefreshToken;
import com.bhojanbandhu.platform.authentication.entity.Role;
import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.mapper.UserMapper;
import com.bhojanbandhu.platform.authentication.repository.RefreshTokenRepository;
import com.bhojanbandhu.platform.authentication.repository.RoleRepository;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.authentication.security.JwtService;
import com.bhojanbandhu.platform.authentication.service.AuthenticationService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UserMapper userMapper;

    public AuthenticationServiceImpl(
            UserRepository userRepository,
            RoleRepository roleRepository,
            RefreshTokenRepository refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            UserMapper userMapper) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userMapper = userMapper;
    }
    @Override
public AuthenticationResponse register(RegisterRequest request) {

    try {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists.");
        }

        if (userRepository.existsByPhone(request.getPhone())) {
            throw new RuntimeException("Phone number already exists.");
        }


        Role role = roleRepository.findByName(request.getRole())
                .orElseThrow(() -> new RuntimeException("Role not found."));

        
        User user = userMapper.toEntity(request, role);

       

        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user = userRepository.save(user);

       

        String accessToken = jwtService.generateAccessToken(user.getEmail());
        String refreshToken = jwtService.generateRefreshToken(user.getEmail());

        saveRefreshToken(user, refreshToken);

        

        return new AuthenticationResponse(
                accessToken,
                refreshToken,
                userMapper.toUserResponse(user)
        );

    } catch (Exception e) {
        e.printStackTrace();   // This prints the exact error
        throw e;
    }
}

    // @Override
    // public AuthenticationResponse register(RegisterRequest request) {

    //     if (userRepository.existsByEmail(request.getEmail())) {
    //         throw new RuntimeException("Email already exists.");
    //     }

    //     if (userRepository.existsByPhone(request.getPhone())) {
    //         throw new RuntimeException("Phone number already exists.");
    //     }
    //     System.out.println("========== DEBUG ==========");
    //     System.out.println("Requested role = " + request.getRole());

    //     roleRepository.findAll().forEach(roleItem ->
    //         System.out.println("Role in DB = " + roleItem.getName()));

    //     System.out.println("===========================");

    //     Role role = roleRepository.findByName(request.getRole())
    //             .orElseThrow(() -> new RuntimeException("Role not found."));

    //     User user = userMapper.toEntity(request, role);

    //     user.setPassword(passwordEncoder.encode(request.getPassword()));

    //     user = userRepository.save(user);

    //     String accessToken = jwtService.generateAccessToken(user.getEmail());
    //     String refreshToken = jwtService.generateRefreshToken(user.getEmail());

    //     saveRefreshToken(user, refreshToken);

    //     return new AuthenticationResponse(
    //             accessToken,
    //             refreshToken,
    //             userMapper.toUserResponse(user)
    //     );
    // }

    private void saveRefreshToken(User user, String token) {

        refreshTokenRepository.findAllByUser(user)
        .forEach(existingToken -> {
            existingToken.setRevoked(true);
            refreshTokenRepository.save(existingToken);
        });
        RefreshToken refreshToken = new RefreshToken();

        refreshToken.setUser(user);
        refreshToken.setToken(token);
        refreshToken.setRevoked(false);
        refreshToken.setExpiryDate(jwtService.getTokenExpiry(token));

        refreshTokenRepository.save(refreshToken);
    }
    @Override
    @Transactional
public AuthenticationResponse login(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("Invalid email or password."));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new RuntimeException("Invalid email or password.");
    }

    if (!Boolean.TRUE.equals(user.getEnabled())) {
        throw new RuntimeException("User account is disabled.");
    }

    if (!Boolean.TRUE.equals(user.getAccountNonLocked())) {
        throw new RuntimeException("User account is locked.");
    }

    String accessToken = jwtService.generateAccessToken(user.getEmail());
    String refreshToken = jwtService.generateRefreshToken(user.getEmail());

    saveRefreshToken(user, refreshToken);

    return new AuthenticationResponse(
            accessToken,
            refreshToken,
            userMapper.toUserResponse(user)
    );
}
    @Override
public AuthenticationResponse refreshToken(String refreshToken) {

    RefreshToken storedToken = refreshTokenRepository.findByToken(refreshToken)
            .orElseThrow(() -> new RuntimeException("Refresh token not found."));

    if (Boolean.TRUE.equals(storedToken.getRevoked())) {
        throw new RuntimeException("Refresh token has been revoked.");
    }

    User user = storedToken.getUser();

    if (!jwtService.isTokenValid(refreshToken, user.getEmail())) {
        throw new RuntimeException("Invalid or expired refresh token.");
    }

    String newAccessToken = jwtService.generateAccessToken(user.getEmail());

    return new AuthenticationResponse(
            newAccessToken,
            refreshToken,
            userMapper.toUserResponse(user)
    );
}
    @Override
public void logout(String refreshToken) {

    RefreshToken token = refreshTokenRepository.findByToken(refreshToken)
            .orElseThrow(() -> new RuntimeException("Refresh token not found."));

    token.setRevoked(true);

    refreshTokenRepository.save(token);
}
}