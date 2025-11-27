package com.caregiver.auth.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.util.List;

@Data
public class RegisterCaregiverRequest {
    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotNull(message = "Age is required")
    @Min(value = 18, message = "Age must be at least 18")
    private Integer age;

    @NotBlank(message = "Gender is required")
    private String gender;

    @NotBlank(message = "Address is required")
    private String address;

    @NotBlank(message = "District is required")
    private String district;

    @NotBlank(message = "Postal code is required")
    private String postalCode;

    @NotBlank(message = "Contact number is required")
    private String contactNumber;

    @NotBlank(message = "Marital status is required")
    private String maritalStatus;

    @NotBlank(message = "ID type is required")
    private String idType;

    @NotBlank(message = "ID number is required")
    private String idNumber;

    @NotBlank(message = "Qualification summary is required")
    private String qualificationSummary;

    @NotNull(message = "Experience years is required")
    @Min(value = 0, message = "Experience years cannot be negative")
    private Integer experienceYears;

    @NotEmpty(message = "Skills are required")
    private List<String> skills;

    @NotEmpty(message = "Languages are required")
    private List<String> languages;

    @NotBlank(message = "Bank name is required")
    private String bankName;

    @NotBlank(message = "Bank branch is required")
    private String bankBranch;

    @NotBlank(message = "Account name is required")
    private String accountName;

    @NotBlank(message = "Account number is required")
    private String accountNumber;
}









