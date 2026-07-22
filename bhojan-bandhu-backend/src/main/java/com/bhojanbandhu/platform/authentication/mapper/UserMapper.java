package com.bhojanbandhu.platform.authentication.mapper;

import com.bhojanbandhu.platform.authentication.dto.request.RegisterRequest;
import com.bhojanbandhu.platform.authentication.dto.response.UserResponse;
import com.bhojanbandhu.platform.authentication.entity.Role;
import com.bhojanbandhu.platform.authentication.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {

    public User toEntity(RegisterRequest request, Role role) {

        User user = new User();

        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());

        // Password will be encoded inside AuthenticationServiceImpl
        user.setPassword(request.getPassword());

        user.setRole(role);

        user.setEnabled(true);
        user.setAccountNonLocked(true);

        return user;
    }

    public UserResponse toUserResponse(User user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFirstName(user.getFirstName());
        response.setLastName(user.getLastName());
        response.setEmail(user.getEmail());
        response.setPhone(user.getPhone());
        response.setRole(user.getRole().getName().name());

        return response;
    }
}