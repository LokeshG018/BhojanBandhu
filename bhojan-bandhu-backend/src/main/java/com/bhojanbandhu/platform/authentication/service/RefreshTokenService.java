package com.bhojanbandhu.platform.authentication.service;

import com.bhojanbandhu.platform.authentication.entity.RefreshToken;
import com.bhojanbandhu.platform.authentication.entity.User;

public interface RefreshTokenService {

    RefreshToken createRefreshToken(User user);

    RefreshToken verifyRefreshToken(String token);

    void deleteByUser(User user);

}