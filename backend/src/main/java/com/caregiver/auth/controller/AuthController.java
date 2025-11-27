package com.caregiver.auth.controller;

import com.caregiver.auth.dto.LoginRequest;
import com.caregiver.auth.dto.LoginResponse;
import com.caregiver.auth.dto.RegisterCaregiverRequest;
import com.caregiver.auth.dto.RegisterCustomerRequest;
import com.caregiver.auth.service.AuthService;
import com.caregiver.users.dto.UserDto;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register/caregiver")
    public ResponseEntity<UserDto> registerCaregiver(@Valid @RequestBody RegisterCaregiverRequest request) {
        return ResponseEntity.ok(authService.registerCaregiver(request));
    }

    @PostMapping("/register/customer")
    public ResponseEntity<UserDto> registerCustomer(@Valid @RequestBody RegisterCustomerRequest request) {
        return ResponseEntity.ok(authService.registerCustomer(request));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        return ResponseEntity.ok(authService.getCurrentUser(email));
    }
}









