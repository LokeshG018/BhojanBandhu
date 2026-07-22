package com.bhojanbandhu.platform.authentication.service.impl;

import com.bhojanbandhu.platform.authentication.entity.RefreshToken;
import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.repository.RefreshTokenRepository;
import com.bhojanbandhu.platform.authentication.service.RefreshTokenService;
import org.springframework.stereotype.Service;

@Service
public class RefreshTokenServiceImpl implements RefreshTokenService {

    private final RefreshTokenRepository refreshTokenRepository;

    public RefreshTokenServiceImpl(RefreshTokenRepository refreshTokenRepository) {
        this.refreshTokenRepository = refreshTokenRepository;
    }

    @Override
    public RefreshToken createRefreshToken(User user) {
        return null;
    }

    @Override
    public RefreshToken verifyRefreshToken(String token) {
        return null;
    }

    @Override
    public void deleteByUser(User user) {
        refreshTokenRepository.deleteByUser(user);
    }
}