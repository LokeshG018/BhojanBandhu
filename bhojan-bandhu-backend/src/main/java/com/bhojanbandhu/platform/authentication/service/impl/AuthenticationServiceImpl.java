package com.bhojanbandhu.platform.authentication.service.impl;

import com.bhojanbandhu.platform.authentication.dto.request.LoginRequest;
import com.bhojanbandhu.platform.authentication.dto.request.RegisterRequest;
import com.bhojanbandhu.platform.authentication.dto.response.AuthenticationResponse;
import com.bhojanbandhu.platform.authentication.entity.RefreshToken;
import com.bhojanbandhu.platform.authentication.entity.Role;
import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.enums.RoleName;
import com.bhojanbandhu.platform.authentication.mapper.UserMapper;
import com.bhojanbandhu.platform.authentication.repository.RefreshTokenRepository;
import com.bhojanbandhu.platform.authentication.repository.RoleRepository;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import com.bhojanbandhu.platform.authentication.security.JwtService;
import com.bhojanbandhu.platform.authentication.service.AuthenticationService;
import com.bhojanbandhu.platform.exception.ConflictException;
import com.bhojanbandhu.platform.exception.ResourceNotFoundException;
import com.bhojanbandhu.platform.exception.UnauthorizedException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

@Slf4j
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
    @Transactional
    public AuthenticationResponse register(RegisterRequest request) {
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(normalizedEmail)) {
            throw new ConflictException("Email already exists.");
        }

        if (StringUtils.hasText(request.getPhone()) && userRepository.existsByPhone(request.getPhone().trim())) {
            throw new ConflictException("Phone number already exists.");
        }

        RoleName requestedRole = request.getRole() != null ? request.getRole() : RoleName.ROLE_CUSTOMER;
        if (requestedRole == RoleName.ROLE_ADMIN) {
            log.warn("Blocked attempt to self-register as ROLE_ADMIN for email={}", normalizedEmail);
            throw new AccessDeniedException("Public registration as ADMIN is not allowed.");
        }

        Role role = roleRepository.findByName(requestedRole)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found: " + requestedRole));

        User user = userMapper.toEntity(request, role);
        user.setEmail(normalizedEmail);
        if (StringUtils.hasText(request.getPhone())) {
            user.setPhone(request.getPhone().trim());
        }
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        user = userRepository.save(user);
        log.info("Registered new user id={} role={}", user.getId(), requestedRole);

        String accessToken = jwtService.generateAccessToken(user.getEmail());
        String refreshToken = jwtService.generateRefreshToken(user.getEmail());

        saveRefreshToken(user, refreshToken);

        return new AuthenticationResponse(
                accessToken,
                refreshToken,
                userMapper.toUserResponse(user)
        );
    }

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
        String normalizedEmail = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new UnauthorizedException("Invalid email or password.");
        }

        if (!Boolean.TRUE.equals(user.getEnabled())) {
            throw new UnauthorizedException("User account is disabled.");
        }

        if (!Boolean.TRUE.equals(user.getAccountNonLocked())) {
            throw new UnauthorizedException("User account is locked.");
        }

        String accessToken = jwtService.generateAccessToken(user.getEmail());
        String refreshToken = jwtService.generateRefreshToken(user.getEmail());

        saveRefreshToken(user, refreshToken);
        log.info("User logged in id={} role={}", user.getId(), user.getRole().getName());

        return new AuthenticationResponse(
                accessToken,
                refreshToken,
                userMapper.toUserResponse(user)
        );
    }

    @Override
    @Transactional(readOnly = true)
    public AuthenticationResponse refreshToken(String refreshToken) {
        RefreshToken storedToken = refreshTokenRepository.findByToken(refreshToken)
                .orElseThrow(() -> new UnauthorizedException("Refresh token not found."));

        if (Boolean.TRUE.equals(storedToken.getRevoked())) {
            throw new UnauthorizedException("Refresh token has been revoked.");
        }

        User user = storedToken.getUser();

        try {
            if (!jwtService.isTokenValid(refreshToken, user.getEmail())) {
                throw new UnauthorizedException("Invalid or expired refresh token.");
            }
        } catch (UnauthorizedException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new UnauthorizedException("Invalid or expired refresh token.");
        }

        String newAccessToken = jwtService.generateAccessToken(user.getEmail());

        return new AuthenticationResponse(
                newAccessToken,
                refreshToken,
                userMapper.toUserResponse(user)
        );
    }

    @Override
    @Transactional
    public void logout(String refreshToken) {
        RefreshToken token = refreshTokenRepository.findByToken(refreshToken)
                .orElseThrow(() -> new ResourceNotFoundException("Refresh token not found."));

        token.setRevoked(true);
        refreshTokenRepository.save(token);
        log.info("Revoked refresh token for user id={}", token.getUser().getId());
    }
}