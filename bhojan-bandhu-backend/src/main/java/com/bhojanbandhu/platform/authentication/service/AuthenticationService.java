package com.bhojanbandhu.platform.authentication.service;

import com.bhojanbandhu.platform.authentication.dto.request.LoginRequest;
import com.bhojanbandhu.platform.authentication.dto.request.RegisterRequest;
import com.bhojanbandhu.platform.authentication.dto.response.AuthenticationResponse;

public interface AuthenticationService {

    AuthenticationResponse register(RegisterRequest request);

    AuthenticationResponse login(LoginRequest request);

    AuthenticationResponse refreshToken(String refreshToken);

    void logout(String refreshToken);

}