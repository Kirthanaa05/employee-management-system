package com.kirthanaa.ems.service;

import com.kirthanaa.ems.dto.LoginRequest;
import com.kirthanaa.ems.dto.LoginResponse;
import com.kirthanaa.ems.dto.RegisterRequest;
import com.kirthanaa.ems.entity.Role;
import com.kirthanaa.ems.entity.User;
import com.kirthanaa.ems.repository.UserRepository;
import com.kirthanaa.ems.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public String register(RegisterRequest request){

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(Role.valueOf(request.getRole()))
                .build();

        userRepository.save(user);

        return "User Registered Successfully";
    }

    public LoginResponse login(LoginRequest request){
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if(!passwordMatches){
            throw new RuntimeException("Invalid Password");
        }

        String token =
                jwtUtil.generateToken(
                        user.getEmail()
                );

        return LoginResponse.builder()
                .token(token)
                .role(user.getRole().name())
                .build();
    }
}
