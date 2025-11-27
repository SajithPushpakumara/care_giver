package com.caregiver.auth.service;

import com.caregiver.auth.JwtService;
import com.caregiver.auth.dto.LoginRequest;
import com.caregiver.auth.dto.LoginResponse;
import com.caregiver.auth.dto.RegisterCaregiverRequest;
import com.caregiver.auth.dto.RegisterCustomerRequest;
import com.caregiver.caregivers.entity.Caregiver;
import com.caregiver.caregivers.repository.CaregiverRepository;
import com.caregiver.common.enums.CaregiverStatus;
import com.caregiver.common.enums.UserRole;
import com.caregiver.common.enums.UserStatus;
import com.caregiver.customers.entity.Customer;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.users.dto.UserDto;
import com.caregiver.users.entity.User;
import com.caregiver.users.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final CaregiverRepository caregiverRepository;
    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;

    @Transactional
    public UserDto registerCaregiver(RegisterCaregiverRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(UserRole.CAREGIVER)
                .status(UserStatus.ACTIVE)
                .build();

        user = userRepository.save(user);

        Caregiver caregiver = Caregiver.builder()
                .userId(user.getId())
                .fullName(request.getFullName())
                .age(request.getAge())
                .gender(request.getGender())
                .address(request.getAddress())
                .district(request.getDistrict())
                .postalCode(request.getPostalCode())
                .contactNumber(request.getContactNumber())
                .maritalStatus(request.getMaritalStatus())
                .idType(request.getIdType())
                .idNumber(request.getIdNumber())
                .qualificationSummary(request.getQualificationSummary())
                .experienceYears(request.getExperienceYears())
                .skills(request.getSkills())
                .languages(request.getLanguages())
                .bankName(request.getBankName())
                .bankBranch(request.getBankBranch())
                .accountName(request.getAccountName())
                .accountNumber(request.getAccountNumber())
                .status(CaregiverStatus.PENDING_REVIEW)
                .build();

        caregiverRepository.save(caregiver);

        return mapToUserDto(user);
    }

    @Transactional
    public UserDto registerCustomer(RegisterCustomerRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(UserRole.CUSTOMER)
                .status(UserStatus.ACTIVE)
                .build();

        user = userRepository.save(user);

        Customer customer = Customer.builder()
                .userId(user.getId())
                .name(request.getName())
                .address(request.getAddress())
                .contactNumber(request.getContactNumber())
                .email(request.getEmail())
                .build();

        customerRepository.save(customer);

        return mapToUserDto(user);
    }

    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
        String token = jwtService.generateToken(userDetails);

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        return LoginResponse.builder()
                .token(token)
                .user(mapToUserDto(user))
                .build();
    }

    public UserDto getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return mapToUserDto(user);
    }

    private UserDto mapToUserDto(User user) {
        return UserDto.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole())
                .status(user.getStatus())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
}









