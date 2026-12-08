package com.bhojanbandhu.platform.authentication.security;

import com.bhojanbandhu.platform.authentication.entity.User;
import com.bhojanbandhu.platform.authentication.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail())
                .password(user.getPassword())
                .authorities(user.getRole().getName().name())
                .disabled(!Boolean.TRUE.equals(user.getEnabled()))
                .accountLocked(!Boolean.TRUE.equals(user.getAccountNonLocked()))
                .build();
    }
}